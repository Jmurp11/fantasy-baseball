"""Monte Carlo matchup simulation engine.

Runs 10,000 iterations per category to estimate win probabilities for
head-to-head fantasy matchups.
"""

import logging
from datetime import datetime
from decimal import Decimal
from typing import Dict, List, Optional

import numpy as np
from sqlalchemy import text
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models import (
    FantasyMatchup, FantasyRoster, MatchupSimulation,
    PlayerWeeklyProjection, MlbBattingGameStat, MlbPitchingGameStat, MlbGame,
)
from app.utils.stats import compute_std_from_variance, safe_divide

logger = logging.getLogger(__name__)

SIMS = 10_000

BATTING_CATS = ["runs", "hr", "rbi", "avg", "sb", "ops"]
PITCHING_CATS = ["wins", "strikeouts", "era", "whip", "saves_holds", "quality_starts"]
ALL_CATS = BATTING_CATS + PITCHING_CATS

# For ERA and WHIP, lower is better
LOWER_IS_BETTER = {"era", "whip"}

# Map category names to projection column names
CAT_TO_PROJ_COL = {
    "runs": "proj_runs",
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

# Counting stats are summed across the team; rate stats are averaged
RATE_STATS = {"avg", "ops", "era", "whip"}


def simulate_category(mean_a: float, std_a: float, mean_b: float, std_b: float) -> float:
    """Run 10K Monte Carlo iterations comparing two teams in one category.
    Returns team A's win probability (0.0 to 1.0)."""
    a_samples = np.random.normal(mean_a, max(std_a, 0.001), SIMS)
    b_samples = np.random.normal(mean_b, max(std_b, 0.001), SIMS)
    return float(np.mean(a_samples > b_samples))


def run_simulation(league_id: str, week: int) -> dict:
    """Run Monte Carlo simulation for all matchups in a given league/week."""
    db = SessionLocal()
    try:
        matchups = _get_week_matchups(db, league_id, week)
        results = []

        for matchup in matchups:
            team_a_stats = _aggregate_team_projections(db, str(matchup.team_a), league_id, week)
            team_b_stats = _aggregate_team_projections(db, str(matchup.team_b), league_id, week)

            category_probs = {}
            for cat in ALL_CATS:
                prob = simulate_category(
                    team_a_stats[cat]["mean"], team_a_stats[cat]["std"],
                    team_b_stats[cat]["mean"], team_b_stats[cat]["std"],
                )
                # For ERA/WHIP, lower is better, so invert
                if cat in LOWER_IS_BETTER:
                    prob = 1.0 - prob
                category_probs[cat] = round(prob, 4)

            overall_win_prob = sum(category_probs.values()) / len(category_probs)

            _save_simulation_result(
                db, league_id, week, matchup,
                overall_win_prob, category_probs,
            )

            results.append({
                "teamA": str(matchup.team_a),
                "teamB": str(matchup.team_b),
                "winProbability": round(overall_win_prob, 4),
                "categoryWinProbs": category_probs,
            })

        db.commit()
        return {"leagueId": league_id, "week": week, "matchups": results}
    except Exception:
        db.rollback()
        raise
    finally:
        db.close()


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def _get_week_matchups(db: Session, league_id: str, week: int) -> list:
    """Fetch all matchups for a given league and week."""
    return (
        db.query(FantasyMatchup)
        .filter(
            FantasyMatchup.league_id == league_id,
            FantasyMatchup.week == week,
        )
        .all()
    )


def _aggregate_team_projections(
    db: Session, team_id: str, league_id: str, week: int
) -> Dict[str, Dict[str, float]]:
    """Aggregate weekly projections for all players on a team.

    Returns a dict mapping each category to {"mean": float, "std": float}.
    Counting stats are summed; rate stats are averaged weighted by volume.
    Standard deviations are estimated from historical per-game variance.
    """
    # Get roster player IDs
    roster_rows = (
        db.query(FantasyRoster.player_id)
        .filter(
            FantasyRoster.team_id == team_id,
            FantasyRoster.league_id == league_id,
            FantasyRoster.is_active.is_(True),
        )
        .all()
    )
    player_ids = [r[0] for r in roster_rows]

    # Load weekly projections for these players
    projections = (
        db.query(PlayerWeeklyProjection)
        .filter(
            PlayerWeeklyProjection.player_id.in_(player_ids),
            PlayerWeeklyProjection.league_id == league_id,
        )
        .all()
    )

    # Build per-category aggregation
    cat_values: Dict[str, list] = {cat: [] for cat in ALL_CATS}

    for proj in projections:
        for cat, col in CAT_TO_PROJ_COL.items():
            val = getattr(proj, col, None)
            if val is not None:
                cat_values[cat].append(float(val))

    result = {}
    for cat in ALL_CATS:
        values = cat_values[cat]
        if cat in RATE_STATS:
            # Rate stats: weighted mean across players
            mean = safe_divide(sum(values), len(values)) if values else 0.0
        else:
            # Counting stats: sum across players
            mean = sum(values)

        # Estimate std from historical data or use a fraction of the mean
        std = _estimate_category_std(db, player_ids, cat)
        result[cat] = {"mean": mean, "std": std}

    return result


def _estimate_category_std(
    db: Session, player_ids: list, category: str
) -> float:
    """Estimate the standard deviation for a category across the team.

    Uses historical game-by-game variance for the players involved.
    Falls back to a heuristic (20% of the expected mean) if data is sparse.
    """
    if not player_ids:
        return 1.0

    # Map category to the corresponding game stat column
    batting_col_map = {
        "runs": "runs", "hr": "home_runs", "rbi": "rbi",
        "sb": "stolen_bases",
    }
    pitching_col_map = {
        "wins": "win_flag", "strikeouts": "strikeouts",
        "saves_holds": "saves", "quality_starts": "quality_start_flag",
    }

    if category in batting_col_map:
        col = batting_col_map[category]
        stmt = text(f"""
            SELECT COALESCE(STDDEV({col}), 1.0) AS sd
            FROM mlb_batting_game_stats
            WHERE player_id = ANY(:pids)
        """)
        row = db.execute(stmt, {"pids": player_ids}).mappings().first()
        return float(row["sd"]) if row and row["sd"] else 1.0

    if category in pitching_col_map:
        col = pitching_col_map[category]
        # For boolean flags, use 0/1 cast
        expr = f"CAST({col} AS INT)" if col in ("win_flag", "quality_start_flag") else col
        stmt = text(f"""
            SELECT COALESCE(STDDEV({expr}), 1.0) AS sd
            FROM mlb_pitching_game_stats
            WHERE player_id = ANY(:pids)
        """)
        row = db.execute(stmt, {"pids": player_ids}).mappings().first()
        return float(row["sd"]) if row and row["sd"] else 1.0

    # Rate stats (avg, ops, era, whip): use a fixed reasonable std
    rate_std_defaults = {
        "avg": 0.025,
        "ops": 0.060,
        "era": 0.80,
        "whip": 0.15,
    }
    return rate_std_defaults.get(category, 1.0)


def _save_simulation_result(
    db: Session, league_id: str, week: int,
    matchup: FantasyMatchup, win_prob: float,
    category_probs: Dict[str, float],
) -> None:
    """Save simulation results for both teams in the matchup."""
    now = datetime.utcnow()

    # Save for team A
    sim_a = MatchupSimulation(
        league_id=league_id,
        week=week,
        team_id=matchup.team_a,
        win_probability=Decimal(str(round(win_prob, 4))),
        category_win_probs=category_probs,
        created_at=now,
    )
    db.add(sim_a)

    # Save for team B (inverted probabilities)
    inverted_probs = {k: round(1.0 - v, 4) for k, v in category_probs.items()}
    sim_b = MatchupSimulation(
        league_id=league_id,
        week=week,
        team_id=matchup.team_b,
        win_probability=Decimal(str(round(1.0 - win_prob, 4))),
        category_win_probs=inverted_probs,
        created_at=now,
    )
    db.add(sim_b)
