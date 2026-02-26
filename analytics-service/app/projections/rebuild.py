"""Projection engine: rebuild rest-of-season projections using a weighted formula.

Formula: 50% last season + 30% last 30 days + 20% career average.
"""

import logging
from datetime import datetime, timedelta
from decimal import Decimal

from sqlalchemy import text
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models import (
    MlbPlayer, PlayerRestOfSeasonProjection, FantasyRoster,
    MlbBattingGameStat, MlbPitchingGameStat, MlbGame,
)
from app.utils.stats import (
    safe_divide, compute_batting_avg, compute_ops,
    compute_era, compute_whip, weighted_average,
)

logger = logging.getLogger(__name__)

WEIGHTS = {
    "last_year": 0.5,
    "last_30": 0.3,
    "career": 0.2,
}

# Batting counting stat columns on mlb_batting_game_stats
BATTING_COUNTING = [
    "runs", "hits", "home_runs", "rbi", "stolen_bases", "total_bases",
    "at_bats", "walks", "hbp",
]

# Pitching counting stat columns on mlb_pitching_game_stats
PITCHING_COUNTING = [
    "innings_pitched", "earned_runs", "hits_allowed", "walks",
    "strikeouts", "home_runs_allowed",
]
PITCHING_FLAG_SUMS = ["win_flag", "quality_start_flag", "holds", "saves"]


def rebuild_projections(league_id: str) -> dict:
    """Rebuild ROS projections for all players relevant to a league."""
    db = SessionLocal()
    try:
        players = _get_active_players(db, league_id)
        projected_count = 0
        now = datetime.utcnow()
        current_season = now.year

        for player in players:
            pid = player.player_id

            # Gather three stat windows for batting
            bat_ly = _get_batting_stats(db, pid, season=current_season - 1)
            bat_30 = _get_batting_stats_last_n_days(db, pid, days=30)
            bat_career = _get_batting_career_avg(db, pid)

            # Gather three stat windows for pitching
            pit_ly = _get_pitching_stats(db, pid, season=current_season - 1)
            pit_30 = _get_pitching_stats_last_n_days(db, pid, days=30)
            pit_career = _get_pitching_career_avg(db, pid)

            projection = _compute_weighted_projection(
                bat_ly, bat_30, bat_career,
                pit_ly, pit_30, pit_career,
            )

            _save_projection(db, pid, current_season, projection, now)
            projected_count += 1

        db.commit()
        return {"status": "ok", "playersProjected": projected_count}
    except Exception:
        db.rollback()
        raise
    finally:
        db.close()


# ---------------------------------------------------------------------------
# Player retrieval
# ---------------------------------------------------------------------------

def _get_active_players(db: Session, league_id: str) -> list:
    """Get all players on active rosters in the given league."""
    roster_player_ids = (
        db.query(FantasyRoster.player_id)
        .filter(
            FantasyRoster.league_id == league_id,
            FantasyRoster.is_active.is_(True),
        )
        .distinct()
        .all()
    )
    pids = [r[0] for r in roster_player_ids]
    if not pids:
        # Fallback: project all known players
        return db.query(MlbPlayer).all()
    return db.query(MlbPlayer).filter(MlbPlayer.player_id.in_(pids)).all()


# ---------------------------------------------------------------------------
# Batting stat windows
# ---------------------------------------------------------------------------

def _batting_row_to_dict(row) -> dict:
    """Convert a raw query row (sums) into a dict keyed by stat name."""
    if row is None:
        return {k: 0.0 for k in BATTING_COUNTING}
    return {k: float(getattr(row, k, 0) or 0) for k in BATTING_COUNTING}


def _get_batting_stats(db: Session, player_id: int, season: int) -> dict:
    """Full-season batting totals for a given season."""
    row = (
        db.query(
            *[
                getattr(MlbBattingGameStat, col)
                if col in ("runs", "hits", "home_runs", "rbi", "stolen_bases",
                           "total_bases", "at_bats", "walks", "hbp")
                else None
                for col in BATTING_COUNTING
            ]
        )
        .first()
    ) if False else None  # noqa – replaced by raw SQL for clarity

    stmt = text("""
        SELECT
            COALESCE(SUM(b.runs), 0)           AS runs,
            COALESCE(SUM(b.hits), 0)           AS hits,
            COALESCE(SUM(b.home_runs), 0)      AS home_runs,
            COALESCE(SUM(b.rbi), 0)            AS rbi,
            COALESCE(SUM(b.stolen_bases), 0)   AS stolen_bases,
            COALESCE(SUM(b.total_bases), 0)    AS total_bases,
            COALESCE(SUM(b.at_bats), 0)        AS at_bats,
            COALESCE(SUM(b.walks), 0)          AS walks,
            COALESCE(SUM(b.hbp), 0)            AS hbp
        FROM mlb_batting_game_stats b
        JOIN mlb_games g ON b.game_id = g.game_id
        WHERE b.player_id = :pid AND g.season = :season
    """)
    row = db.execute(stmt, {"pid": player_id, "season": season}).mappings().first()
    if row is None:
        return {k: 0.0 for k in BATTING_COUNTING}
    return {k: float(row.get(k, 0) or 0) for k in BATTING_COUNTING}


def _get_batting_stats_last_n_days(db: Session, player_id: int, days: int = 30) -> dict:
    """Batting totals for the last N days, annualized to a full season (~162 games)."""
    cutoff = (datetime.utcnow() - timedelta(days=days)).date()
    stmt = text("""
        SELECT
            COALESCE(SUM(b.runs), 0)           AS runs,
            COALESCE(SUM(b.hits), 0)           AS hits,
            COALESCE(SUM(b.home_runs), 0)      AS home_runs,
            COALESCE(SUM(b.rbi), 0)            AS rbi,
            COALESCE(SUM(b.stolen_bases), 0)   AS stolen_bases,
            COALESCE(SUM(b.total_bases), 0)    AS total_bases,
            COALESCE(SUM(b.at_bats), 0)        AS at_bats,
            COALESCE(SUM(b.walks), 0)          AS walks,
            COALESCE(SUM(b.hbp), 0)            AS hbp,
            COUNT(DISTINCT g.game_id)          AS games_played
        FROM mlb_batting_game_stats b
        JOIN mlb_games g ON b.game_id = g.game_id
        WHERE b.player_id = :pid AND g.game_date >= :cutoff
    """)
    row = db.execute(stmt, {"pid": player_id, "cutoff": cutoff}).mappings().first()
    if row is None:
        return {k: 0.0 for k in BATTING_COUNTING}

    games_played = float(row.get("games_played", 0) or 0)
    # Annualize: scale to 162-game season
    scale = safe_divide(162.0, games_played, default=1.0) if games_played > 0 else 1.0
    result = {}
    for k in BATTING_COUNTING:
        result[k] = float(row.get(k, 0) or 0) * scale
    return result


def _get_batting_career_avg(db: Session, player_id: int) -> dict:
    """Career per-season average batting stats."""
    stmt = text("""
        SELECT
            AVG(season_runs)          AS runs,
            AVG(season_hits)          AS hits,
            AVG(season_hr)            AS home_runs,
            AVG(season_rbi)           AS rbi,
            AVG(season_sb)            AS stolen_bases,
            AVG(season_tb)            AS total_bases,
            AVG(season_ab)            AS at_bats,
            AVG(season_bb)            AS walks,
            AVG(season_hbp)           AS hbp
        FROM (
            SELECT
                g.season,
                SUM(b.runs)           AS season_runs,
                SUM(b.hits)           AS season_hits,
                SUM(b.home_runs)      AS season_hr,
                SUM(b.rbi)            AS season_rbi,
                SUM(b.stolen_bases)   AS season_sb,
                SUM(b.total_bases)    AS season_tb,
                SUM(b.at_bats)        AS season_ab,
                SUM(b.walks)          AS season_bb,
                SUM(b.hbp)            AS season_hbp
            FROM mlb_batting_game_stats b
            JOIN mlb_games g ON b.game_id = g.game_id
            WHERE b.player_id = :pid
            GROUP BY g.season
        ) sub
    """)
    row = db.execute(stmt, {"pid": player_id}).mappings().first()
    if row is None:
        return {k: 0.0 for k in BATTING_COUNTING}
    return {k: float(row.get(k, 0) or 0) for k in BATTING_COUNTING}


# ---------------------------------------------------------------------------
# Pitching stat windows
# ---------------------------------------------------------------------------

PITCHING_ALL_COLS = [
    "innings_pitched", "earned_runs", "hits_allowed", "walks",
    "strikeouts", "home_runs_allowed", "wins", "quality_starts",
    "holds", "saves",
]


def _pitching_defaults() -> dict:
    return {k: 0.0 for k in PITCHING_ALL_COLS}


def _get_pitching_stats(db: Session, player_id: int, season: int) -> dict:
    """Full-season pitching totals for a given season."""
    stmt = text("""
        SELECT
            COALESCE(SUM(p.innings_pitched), 0)      AS innings_pitched,
            COALESCE(SUM(p.earned_runs), 0)          AS earned_runs,
            COALESCE(SUM(p.hits_allowed), 0)         AS hits_allowed,
            COALESCE(SUM(p.walks), 0)                AS walks,
            COALESCE(SUM(p.strikeouts), 0)           AS strikeouts,
            COALESCE(SUM(p.home_runs_allowed), 0)    AS home_runs_allowed,
            COALESCE(SUM(CASE WHEN p.win_flag THEN 1 ELSE 0 END), 0) AS wins,
            COALESCE(SUM(CASE WHEN p.quality_start_flag THEN 1 ELSE 0 END), 0) AS quality_starts,
            COALESCE(SUM(p.holds), 0)                AS holds,
            COALESCE(SUM(p.saves), 0)                AS saves
        FROM mlb_pitching_game_stats p
        JOIN mlb_games g ON p.game_id = g.game_id
        WHERE p.player_id = :pid AND g.season = :season
    """)
    row = db.execute(stmt, {"pid": player_id, "season": season}).mappings().first()
    if row is None:
        return _pitching_defaults()
    return {k: float(row.get(k, 0) or 0) for k in PITCHING_ALL_COLS}


def _get_pitching_stats_last_n_days(db: Session, player_id: int, days: int = 30) -> dict:
    """Pitching totals for the last N days, annualized."""
    cutoff = (datetime.utcnow() - timedelta(days=days)).date()
    stmt = text("""
        SELECT
            COALESCE(SUM(p.innings_pitched), 0)      AS innings_pitched,
            COALESCE(SUM(p.earned_runs), 0)          AS earned_runs,
            COALESCE(SUM(p.hits_allowed), 0)         AS hits_allowed,
            COALESCE(SUM(p.walks), 0)                AS walks,
            COALESCE(SUM(p.strikeouts), 0)           AS strikeouts,
            COALESCE(SUM(p.home_runs_allowed), 0)    AS home_runs_allowed,
            COALESCE(SUM(CASE WHEN p.win_flag THEN 1 ELSE 0 END), 0) AS wins,
            COALESCE(SUM(CASE WHEN p.quality_start_flag THEN 1 ELSE 0 END), 0) AS quality_starts,
            COALESCE(SUM(p.holds), 0)                AS holds,
            COALESCE(SUM(p.saves), 0)                AS saves,
            COUNT(DISTINCT g.game_id)                AS games_played
        FROM mlb_pitching_game_stats p
        JOIN mlb_games g ON p.game_id = g.game_id
        WHERE p.player_id = :pid AND g.game_date >= :cutoff
    """)
    row = db.execute(stmt, {"pid": player_id, "cutoff": cutoff}).mappings().first()
    if row is None:
        return _pitching_defaults()

    games_played = float(row.get("games_played", 0) or 0)
    # Annualize: for pitchers, scale to ~32 starts or ~70 relief appearances
    scale = safe_divide(162.0, games_played, default=1.0) if games_played > 0 else 1.0
    result = {}
    for k in PITCHING_ALL_COLS:
        result[k] = float(row.get(k, 0) or 0) * scale
    return result


def _get_pitching_career_avg(db: Session, player_id: int) -> dict:
    """Career per-season average pitching stats."""
    stmt = text("""
        SELECT
            AVG(season_ip)   AS innings_pitched,
            AVG(season_er)   AS earned_runs,
            AVG(season_ha)   AS hits_allowed,
            AVG(season_bb)   AS walks,
            AVG(season_k)    AS strikeouts,
            AVG(season_hra)  AS home_runs_allowed,
            AVG(season_w)    AS wins,
            AVG(season_qs)   AS quality_starts,
            AVG(season_hld)  AS holds,
            AVG(season_sv)   AS saves
        FROM (
            SELECT
                g.season,
                SUM(p.innings_pitched) AS season_ip,
                SUM(p.earned_runs)     AS season_er,
                SUM(p.hits_allowed)    AS season_ha,
                SUM(p.walks)           AS season_bb,
                SUM(p.strikeouts)      AS season_k,
                SUM(p.home_runs_allowed) AS season_hra,
                SUM(CASE WHEN p.win_flag THEN 1 ELSE 0 END) AS season_w,
                SUM(CASE WHEN p.quality_start_flag THEN 1 ELSE 0 END) AS season_qs,
                SUM(p.holds)           AS season_hld,
                SUM(p.saves)           AS season_sv
            FROM mlb_pitching_game_stats p
            JOIN mlb_games g ON p.game_id = g.game_id
            WHERE p.player_id = :pid
            GROUP BY g.season
        ) sub
    """)
    row = db.execute(stmt, {"pid": player_id}).mappings().first()
    if row is None:
        return _pitching_defaults()
    return {k: float(row.get(k, 0) or 0) for k in PITCHING_ALL_COLS}


# ---------------------------------------------------------------------------
# Weighted projection computation
# ---------------------------------------------------------------------------

def _weighted_stat(last_year: float, last_30: float, career: float) -> float:
    """Core formula: 50% last season, 30% last 30 days, 20% career average."""
    values = [last_year, last_30, career]
    weights = [WEIGHTS["last_year"], WEIGHTS["last_30"], WEIGHTS["career"]]
    return weighted_average(values, weights)


def _compute_weighted_projection(
    bat_ly: dict, bat_30: dict, bat_career: dict,
    pit_ly: dict, pit_30: dict, pit_career: dict,
) -> dict:
    """Compute full ROS projection from three stat windows for both batting and pitching."""
    proj = {}

    # Batting counting stats
    for stat in ["runs", "hits", "home_runs", "rbi", "stolen_bases"]:
        proj[stat] = _weighted_stat(bat_ly[stat], bat_30[stat], bat_career[stat])

    # Weighted counting stats for rate computation
    w_hits = _weighted_stat(bat_ly["hits"], bat_30["hits"], bat_career["hits"])
    w_ab = _weighted_stat(bat_ly["at_bats"], bat_30["at_bats"], bat_career["at_bats"])
    w_bb = _weighted_stat(bat_ly["walks"], bat_30["walks"], bat_career["walks"])
    w_hbp = _weighted_stat(bat_ly["hbp"], bat_30["hbp"], bat_career["hbp"])
    w_tb = _weighted_stat(
        bat_ly["total_bases"], bat_30["total_bases"], bat_career["total_bases"]
    )

    # Rate stats computed from weighted counting stats
    proj["avg"] = compute_batting_avg(w_hits, w_ab)
    proj["ops"] = compute_ops(w_hits, w_bb, w_hbp, w_ab, w_tb)

    # Pitching counting stats
    for stat in ["strikeouts", "wins", "quality_starts", "holds", "saves"]:
        proj[stat] = _weighted_stat(pit_ly[stat], pit_30[stat], pit_career[stat])

    proj["saves_holds"] = proj["holds"] + proj["saves"]

    # Pitching rate stats from weighted counting stats
    w_ip = _weighted_stat(
        pit_ly["innings_pitched"], pit_30["innings_pitched"], pit_career["innings_pitched"]
    )
    w_er = _weighted_stat(
        pit_ly["earned_runs"], pit_30["earned_runs"], pit_career["earned_runs"]
    )
    w_p_ha = _weighted_stat(
        pit_ly["hits_allowed"], pit_30["hits_allowed"], pit_career["hits_allowed"]
    )
    w_p_bb = _weighted_stat(
        pit_ly["walks"], pit_30["walks"], pit_career["walks"]
    )

    proj["era"] = compute_era(w_er, w_ip)
    proj["whip"] = compute_whip(w_p_bb, w_p_ha, w_ip)

    return proj


# ---------------------------------------------------------------------------
# Persistence
# ---------------------------------------------------------------------------

def _save_projection(
    db: Session, player_id: int, season: int, projection: dict, now: datetime
) -> None:
    """Upsert a player ROS projection row."""
    # Delete existing projection for this player/season then insert fresh
    db.query(PlayerRestOfSeasonProjection).filter(
        PlayerRestOfSeasonProjection.player_id == player_id,
        PlayerRestOfSeasonProjection.season == season,
    ).delete()

    proj = PlayerRestOfSeasonProjection(
        player_id=player_id,
        season=season,
        created_at=now,
        proj_runs=Decimal(str(round(projection.get("runs", 0), 2))),
        proj_hits=Decimal(str(round(projection.get("hits", 0), 2))),
        proj_hr=Decimal(str(round(projection.get("home_runs", 0), 2))),
        proj_rbi=Decimal(str(round(projection.get("rbi", 0), 2))),
        proj_avg=Decimal(str(round(projection.get("avg", 0), 4))),
        proj_sb=Decimal(str(round(projection.get("stolen_bases", 0), 2))),
        proj_ops=Decimal(str(round(projection.get("ops", 0), 4))),
        proj_wins=Decimal(str(round(projection.get("wins", 0), 2))),
        proj_strikeouts=Decimal(str(round(projection.get("strikeouts", 0), 2))),
        proj_era=Decimal(str(round(projection.get("era", 0), 4))),
        proj_whip=Decimal(str(round(projection.get("whip", 0), 4))),
        proj_saves_holds=Decimal(str(round(projection.get("saves_holds", 0), 2))),
        proj_quality_starts=Decimal(str(round(projection.get("quality_starts", 0), 2))),
    )
    db.add(proj)
