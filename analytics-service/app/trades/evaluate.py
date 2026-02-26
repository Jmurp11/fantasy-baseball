"""Trade evaluation engine.

Computes net projection impact per category, assesses risk factors,
and generates an accept/reject/neutral recommendation.
"""

import logging
from datetime import datetime
from typing import Dict, List

from sqlalchemy import text, func
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models import (
    PlayerRestOfSeasonProjection, FantasyRoster, MlbPlayer,
)
from app.trades.schemas import TradeRequest

logger = logging.getLogger(__name__)

# All projection categories used for evaluation
PROJECTION_CATEGORIES = {
    "runs": "proj_runs",
    "hits": "proj_hits",
    "hr": "proj_hr",
    "rbi": "proj_rbi",
    "avg": "proj_avg",
    "sb": "proj_sb",
    "ops": "proj_ops",
    "wins": "proj_wins",
    "strikeouts": "proj_strikeouts",
    "era": "proj_era",
    "whip": "proj_whip",
    "saves_holds": "proj_saves_holds",
    "quality_starts": "proj_quality_starts",
}

# For these categories, a negative delta is actually good (lower is better)
LOWER_IS_BETTER = {"era", "whip"}

# Categories that are considered "counting" (positive is good)
COUNTING_CATS = {
    "runs", "hits", "hr", "rbi", "sb", "ops", "avg",
    "wins", "strikeouts", "saves_holds", "quality_starts",
}


def evaluate_trade(payload: TradeRequest) -> dict:
    """Evaluate a proposed trade and return recommendation with analysis."""
    db = SessionLocal()
    try:
        send_projections = _get_projections_for_players(db, payload.sendPlayerIds)
        receive_projections = _get_projections_for_players(db, payload.receivePlayerIds)

        net_impact = _compute_net_impact(send_projections, receive_projections)
        risk_factors = _assess_risks(
            db, payload.leagueId, payload.teamId, payload.sendPlayerIds
        )
        recommendation = _determine_recommendation(net_impact)

        return {
            "recommendation": recommendation,
            "netProjectionImpact": net_impact,
            "riskFactors": risk_factors,
        }
    finally:
        db.close()


def _get_projections_for_players(
    db: Session, player_ids: List[int]
) -> Dict[int, Dict[str, float]]:
    """Load the most recent ROS projections for a list of players."""
    result = {}
    for pid in player_ids:
        proj = (
            db.query(PlayerRestOfSeasonProjection)
            .filter(PlayerRestOfSeasonProjection.player_id == pid)
            .order_by(PlayerRestOfSeasonProjection.created_at.desc())
            .first()
        )
        if proj:
            player_proj = {}
            for cat, col in PROJECTION_CATEGORIES.items():
                val = getattr(proj, col, None)
                player_proj[cat] = float(val) if val is not None else 0.0
            result[pid] = player_proj
        else:
            # No projection found; use zeroes
            result[pid] = {cat: 0.0 for cat in PROJECTION_CATEGORIES}
    return result


def _compute_net_impact(
    send_projections: Dict[int, Dict[str, float]],
    receive_projections: Dict[int, Dict[str, float]],
) -> Dict[str, float]:
    """Compute the net category-level delta: receive - send.

    Positive values mean the trade improves the team in that category
    (except for ERA/WHIP where negative is improvement).
    """
    net = {}
    for cat in PROJECTION_CATEGORIES:
        send_total = sum(p.get(cat, 0.0) for p in send_projections.values())
        recv_total = sum(p.get(cat, 0.0) for p in receive_projections.values())
        delta = recv_total - send_total
        net[cat] = round(delta, 4)
    return net


def _assess_risks(
    db: Session, league_id: str, team_id: str, send_player_ids: List[int]
) -> List[str]:
    """Assess risk factors of sending away certain players."""
    risks = []

    # Check if sending a top producer in any counting category
    for cat, col in PROJECTION_CATEGORIES.items():
        if cat in LOWER_IS_BETTER:
            continue  # Skip rate stats for "top producer" analysis

        # Get the team's top 5 players in this category
        team_roster_pids = (
            db.query(FantasyRoster.player_id)
            .filter(
                FantasyRoster.team_id == team_id,
                FantasyRoster.league_id == league_id,
                FantasyRoster.is_active.is_(True),
            )
            .all()
        )
        team_pids = [r[0] for r in team_roster_pids]
        if not team_pids:
            continue

        # Get top 5 in this category from the team's roster
        top_players = (
            db.query(PlayerRestOfSeasonProjection.player_id)
            .filter(
                PlayerRestOfSeasonProjection.player_id.in_(team_pids),
            )
            .order_by(getattr(PlayerRestOfSeasonProjection, col).desc())
            .limit(5)
            .all()
        )
        top_pids = {r[0] for r in top_players}

        for pid in send_player_ids:
            if pid in top_pids:
                player = db.query(MlbPlayer).filter(
                    MlbPlayer.player_id == pid
                ).first()
                name = f"{player.first_name} {player.last_name}" if player else f"Player {pid}"
                risks.append(f"Losing top-5 {cat.upper()} producer: {name}")

    # Check positional scarcity: is the player the only one at their position?
    for pid in send_player_ids:
        roster_entry = (
            db.query(FantasyRoster)
            .filter(
                FantasyRoster.player_id == pid,
                FantasyRoster.team_id == team_id,
                FantasyRoster.league_id == league_id,
                FantasyRoster.is_active.is_(True),
            )
            .first()
        )
        if roster_entry and roster_entry.position:
            pos = roster_entry.position
            same_pos_count = (
                db.query(func.count(FantasyRoster.id))
                .filter(
                    FantasyRoster.team_id == team_id,
                    FantasyRoster.league_id == league_id,
                    FantasyRoster.position == pos,
                    FantasyRoster.is_active.is_(True),
                )
                .scalar()
            )
            if same_pos_count is not None and same_pos_count <= 1:
                player = db.query(MlbPlayer).filter(
                    MlbPlayer.player_id == pid
                ).first()
                name = f"{player.first_name} {player.last_name}" if player else f"Player {pid}"
                risks.append(f"Positional scarcity: {name} is the only {pos}")

    # Deduplicate
    return list(dict.fromkeys(risks))


def _determine_recommendation(net_impact: Dict[str, float]) -> str:
    """Determine accept/reject/neutral based on net impact across categories.

    - 'accept' if net positive in majority of categories
    - 'reject' if net negative in majority
    - 'neutral' otherwise
    """
    positive_count = 0
    negative_count = 0

    for cat, delta in net_impact.items():
        if cat in LOWER_IS_BETTER:
            # For ERA/WHIP: negative delta means improvement (we're getting lower values)
            if delta < 0:
                positive_count += 1
            elif delta > 0:
                negative_count += 1
        else:
            # For counting stats: positive delta means improvement
            if delta > 0:
                positive_count += 1
            elif delta < 0:
                negative_count += 1

    total = len(net_impact)
    if positive_count > total / 2:
        return "accept"
    elif negative_count > total / 2:
        return "reject"
    else:
        return "neutral"
