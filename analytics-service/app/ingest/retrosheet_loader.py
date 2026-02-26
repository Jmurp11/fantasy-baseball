"""Retrosheet historical bulk loader.

Parses Retrosheet event files (.EVN/.EVA), roster files (.ROS), and
daily log CSV files to populate the historical stats database.
Raw data is stored in raw_retrosheet_daily_logs before normalization.
"""

import json
import logging
import os
import re
from datetime import datetime
from typing import List, Optional, Tuple

from sqlalchemy import text
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models import (
    IngestLog, RawRetrosheetDailyLog, MlbPlayer, MlbGame,
    MlbBattingGameStat, MlbPitchingGameStat, PlayerIdMap,
)
from app.ingest.player_id_resolver import resolve_player_id

logger = logging.getLogger(__name__)

# Retrosheet event file record types
RECORD_ID = "id"
RECORD_INFO = "info"
RECORD_START = "start"
RECORD_PLAY = "play"
RECORD_SUB = "sub"
RECORD_DATA = "data"
RECORD_STAT = "stat"


def ingest_retrosheet(directory: str, seasons: Optional[List[int]] = None) -> dict:
    """Bulk-load Retrosheet event files, daily logs, and roster files."""
    db = SessionLocal()

    log = IngestLog(
        source="retrosheet",
        started_at=datetime.utcnow(),
        status="running",
    )
    db.add(log)
    db.flush()

    try:
        processed_seasons: List[int] = []
        total_games = 0
        total_stats = 0

        if not os.path.isdir(directory):
            raise FileNotFoundError(f"Directory not found: {directory}")

        for filename in sorted(os.listdir(directory)):
            filepath = os.path.join(directory, filename)

            if not os.path.isfile(filepath):
                continue

            season = _extract_season_from_filename(filename)
            if season is None:
                continue

            if seasons and season not in seasons:
                continue

            if filename.upper().endswith((".EVN", ".EVA")):
                games, stats = _parse_event_file(db, filepath, season)
                total_games += games
                total_stats += stats
            elif filename.upper().endswith(".ROS"):
                _parse_roster_file(db, filepath, season)
            elif filename.lower().endswith(".csv"):
                games, stats = _parse_daily_log_csv(db, filepath, season)
                total_games += games
                total_stats += stats

            if season not in processed_seasons:
                processed_seasons.append(season)

        log.status = "success"
        log.finished_at = datetime.utcnow()
        log.rows_processed = total_games + total_stats
        db.commit()

        return {
            "status": "ok",
            "seasonsProcessed": sorted(processed_seasons),
            "totalGames": total_games,
            "totalPlayerStats": total_stats,
        }
    except Exception as e:
        db.rollback()
        log.status = "error"
        log.error = str(e)[:500]
        log.finished_at = datetime.utcnow()
        db.commit()
        raise
    finally:
        db.close()


def _extract_season_from_filename(filename: str) -> Optional[int]:
    """Extract a 4-digit season year from a filename.

    Examples: 2023ANA.EVA -> 2023, 2022NL.ROS -> 2022, gl2021.csv -> 2021
    """
    match = re.search(r"(\d{4})", filename)
    if match:
        year = int(match.group(1))
        if 1900 <= year <= 2100:
            return year
    return None


# ---------------------------------------------------------------------------
# Event file parsing (.EVN / .EVA)
# ---------------------------------------------------------------------------

def _parse_event_file(db: Session, filepath: str, season: int) -> Tuple[int, int]:
    """Parse a Retrosheet event file and load games + player stats.

    Returns (games_count, stats_count).
    """
    games_count = 0
    stats_count = 0
    current_game_id_retro: Optional[str] = None
    current_game_db_id: Optional[int] = None
    current_game_date: Optional[str] = None
    player_batting: dict = {}  # retrosheet_id -> accumulated batting stats
    player_pitching: dict = {}  # retrosheet_id -> accumulated pitching stats

    with open(filepath, "r", encoding="utf-8", errors="replace") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue

            parts = line.split(",")
            record_type = parts[0].strip().lower()

            if record_type == RECORD_ID:
                # Save previous game's stats
                if current_game_db_id is not None:
                    stats_count += _flush_game_stats(
                        db, current_game_db_id, player_batting, player_pitching
                    )

                # Start new game
                current_game_id_retro = parts[1].strip() if len(parts) > 1 else ""
                current_game_date = _retro_game_id_to_date(current_game_id_retro)
                current_game_db_id = _upsert_retro_game(
                    db, current_game_id_retro, current_game_date, season
                )
                player_batting = {}
                player_pitching = {}
                games_count += 1

                # Store raw data
                raw_log = RawRetrosheetDailyLog(
                    raw_json={"game_id": current_game_id_retro, "file": os.path.basename(filepath)},
                    season=season,
                )
                db.add(raw_log)

            elif record_type == RECORD_START or record_type == RECORD_SUB:
                # start,playerid,name,team,batting_order,fielding_pos
                if len(parts) >= 6:
                    retro_pid = parts[1].strip()
                    _ensure_player_tracking(retro_pid, player_batting, player_pitching)

            elif record_type == RECORD_PLAY:
                # play,inning,team,playerid,count,pitches,event
                if len(parts) >= 7:
                    retro_pid = parts[3].strip()
                    event = parts[6].strip() if len(parts) > 6 else ""
                    _accumulate_batting_from_event(retro_pid, event, player_batting)

            elif record_type == RECORD_STAT:
                # stat,batt/pitch,playerid,stat_values...
                if len(parts) >= 4:
                    stat_type = parts[1].strip().lower()
                    retro_pid = parts[2].strip()
                    stat_values = parts[3:]

                    if stat_type == "batt":
                        _parse_stat_batting(retro_pid, stat_values, player_batting)
                    elif stat_type == "pitch":
                        _parse_stat_pitching(retro_pid, stat_values, player_pitching)

            elif record_type == RECORD_DATA:
                # data,er,playerid,earned_runs
                if len(parts) >= 4 and parts[1].strip().lower() == "er":
                    retro_pid = parts[2].strip()
                    er = _safe_int(parts[3])
                    if retro_pid not in player_pitching:
                        player_pitching[retro_pid] = _default_pitching_stats()
                    player_pitching[retro_pid]["earned_runs"] = er

    # Flush the last game
    if current_game_db_id is not None:
        stats_count += _flush_game_stats(
            db, current_game_db_id, player_batting, player_pitching
        )

    return games_count, stats_count


def _retro_game_id_to_date(game_id: str) -> str:
    """Convert Retrosheet game ID to a date string.

    Format: TEAMYYYYMMDD0 -> YYYY-MM-DD
    Example: ANA202304150 -> 2023-04-15
    """
    match = re.search(r"(\d{4})(\d{2})(\d{2})", game_id)
    if match:
        return f"{match.group(1)}-{match.group(2)}-{match.group(3)}"
    return "1900-01-01"


def _upsert_retro_game(
    db: Session, retrosheet_game_id: str, game_date: str, season: int
) -> int:
    """Upsert a game record from Retrosheet data. Returns the internal game_id."""
    stmt = text("""
        INSERT INTO mlb_games (retrosheet_game_id, game_date, season)
        VALUES (:retro_id, :game_date, :season)
        ON CONFLICT (retrosheet_game_id) DO UPDATE SET
            game_date = EXCLUDED.game_date,
            season = EXCLUDED.season
        RETURNING game_id
    """)
    result = db.execute(stmt, {
        "retro_id": retrosheet_game_id,
        "game_date": game_date,
        "season": season,
    })
    row = result.fetchone()
    return row[0]


def _ensure_player_tracking(
    retro_pid: str, batting: dict, pitching: dict
) -> None:
    """Ensure a player has entries in the tracking dicts."""
    if retro_pid not in batting:
        batting[retro_pid] = _default_batting_stats()


def _default_batting_stats() -> dict:
    return {
        "plate_appearances": 0, "at_bats": 0, "runs": 0, "hits": 0,
        "singles": 0, "doubles": 0, "triples": 0, "home_runs": 0,
        "total_bases": 0, "rbi": 0, "walks": 0, "hbp": 0,
        "strikeouts": 0, "stolen_bases": 0, "caught_stealing": 0,
    }


def _default_pitching_stats() -> dict:
    return {
        "innings_pitched": 0.0, "hits_allowed": 0, "earned_runs": 0,
        "walks": 0, "strikeouts": 0, "home_runs_allowed": 0,
        "batters_faced": 0, "pitches": 0, "strikes": 0,
        "holds": 0, "saves": 0, "win_flag": False,
        "quality_start_flag": False,
    }


def _accumulate_batting_from_event(
    retro_pid: str, event: str, batting: dict
) -> None:
    """Accumulate batting stats from a Retrosheet play event string."""
    if retro_pid not in batting:
        batting[retro_pid] = _default_batting_stats()

    stats = batting[retro_pid]
    stats["plate_appearances"] += 1

    event_upper = event.upper()

    # Walk
    if event_upper.startswith("W") and not event_upper.startswith("WP"):
        stats["walks"] += 1
        return

    # Hit by pitch
    if event_upper.startswith("HP"):
        stats["hbp"] += 1
        return

    # Strikeout
    if event_upper.startswith("K"):
        stats["at_bats"] += 1
        stats["strikeouts"] += 1
        return

    # Home run
    if event_upper.startswith("HR") or "HR" in event_upper.split("/")[0]:
        stats["at_bats"] += 1
        stats["hits"] += 1
        stats["home_runs"] += 1
        stats["total_bases"] += 4
        return

    # Triple
    if event_upper.startswith("T"):
        stats["at_bats"] += 1
        stats["hits"] += 1
        stats["triples"] += 1
        stats["total_bases"] += 3
        return

    # Double
    if event_upper.startswith("D") and not event_upper.startswith("DI"):
        stats["at_bats"] += 1
        stats["hits"] += 1
        stats["doubles"] += 1
        stats["total_bases"] += 2
        return

    # Single
    if event_upper.startswith("S") and not event_upper.startswith("SB"):
        stats["at_bats"] += 1
        stats["hits"] += 1
        stats["singles"] += 1
        stats["total_bases"] += 1
        return

    # Stolen base (no AB)
    if event_upper.startswith("SB"):
        stats["stolen_bases"] += 1
        stats["plate_appearances"] -= 1  # SB is not a PA
        return

    # Caught stealing (no AB)
    if event_upper.startswith("CS"):
        stats["caught_stealing"] += 1
        stats["plate_appearances"] -= 1
        return

    # Default: out (counts as AB)
    stats["at_bats"] += 1


def _parse_stat_batting(
    retro_pid: str, stat_values: list, batting: dict
) -> None:
    """Parse a Retrosheet stat,batt line into batting stats."""
    if retro_pid not in batting:
        batting[retro_pid] = _default_batting_stats()

    # Retrosheet stat line format (variable length):
    # ab, r, h, 2b, 3b, hr, rbi, sh, sf, hbp, bb, ibb, k, sb, cs, gidp
    if len(stat_values) >= 16:
        s = batting[retro_pid]
        s["at_bats"] = _safe_int(stat_values[0])
        s["runs"] = _safe_int(stat_values[1])
        s["hits"] = _safe_int(stat_values[2])
        s["doubles"] = _safe_int(stat_values[3])
        s["triples"] = _safe_int(stat_values[4])
        s["home_runs"] = _safe_int(stat_values[5])
        s["rbi"] = _safe_int(stat_values[6])
        s["hbp"] = _safe_int(stat_values[9])
        s["walks"] = _safe_int(stat_values[10])
        s["strikeouts"] = _safe_int(stat_values[12])
        s["stolen_bases"] = _safe_int(stat_values[13])
        s["caught_stealing"] = _safe_int(stat_values[14])
        s["singles"] = s["hits"] - s["doubles"] - s["triples"] - s["home_runs"]
        s["total_bases"] = (
            s["singles"] + 2 * s["doubles"] +
            3 * s["triples"] + 4 * s["home_runs"]
        )
        s["plate_appearances"] = (
            s["at_bats"] + s["walks"] + s["hbp"] +
            _safe_int(stat_values[7]) + _safe_int(stat_values[8])
        )


def _parse_stat_pitching(
    retro_pid: str, stat_values: list, pitching: dict
) -> None:
    """Parse a Retrosheet stat,pitch line into pitching stats."""
    if retro_pid not in pitching:
        pitching[retro_pid] = _default_pitching_stats()

    # Retrosheet stat line format for pitching:
    # ip_outs, h, er, bb, k, hr, ...
    if len(stat_values) >= 6:
        s = pitching[retro_pid]
        ip_outs = _safe_int(stat_values[0])
        s["innings_pitched"] = ip_outs / 3.0
        s["hits_allowed"] = _safe_int(stat_values[1])
        s["earned_runs"] = _safe_int(stat_values[2])
        s["walks"] = _safe_int(stat_values[3])
        s["strikeouts"] = _safe_int(stat_values[4])
        s["home_runs_allowed"] = _safe_int(stat_values[5])
        s["quality_start_flag"] = (
            s["innings_pitched"] >= 6.0 and s["earned_runs"] <= 3
        )


def _flush_game_stats(
    db: Session, game_id: int,
    batting: dict, pitching: dict,
) -> int:
    """Insert all accumulated player stats for a game. Returns row count."""
    count = 0

    for retro_pid, stats in batting.items():
        if stats.get("plate_appearances", 0) <= 0 and stats.get("at_bats", 0) <= 0:
            continue

        player_id = resolve_player_id(db, retrosheet_id=retro_pid)
        if player_id is None:
            logger.debug("Could not resolve batting player: %s", retro_pid)
            continue

        stmt = text("""
            INSERT INTO mlb_batting_game_stats (
                game_id, player_id, plate_appearances, at_bats, runs, hits,
                singles, doubles, triples, home_runs, total_bases, rbi,
                walks, hbp, strikeouts, stolen_bases, caught_stealing
            ) VALUES (
                :game_id, :pid, :pa, :ab, :r, :h,
                :s1, :d, :t, :hr, :tb, :rbi,
                :bb, :hbp, :k, :sb, :cs
            )
            ON CONFLICT (player_id, game_id) DO UPDATE SET
                plate_appearances = EXCLUDED.plate_appearances,
                at_bats = EXCLUDED.at_bats,
                runs = EXCLUDED.runs,
                hits = EXCLUDED.hits,
                singles = EXCLUDED.singles,
                doubles = EXCLUDED.doubles,
                triples = EXCLUDED.triples,
                home_runs = EXCLUDED.home_runs,
                total_bases = EXCLUDED.total_bases,
                rbi = EXCLUDED.rbi,
                walks = EXCLUDED.walks,
                hbp = EXCLUDED.hbp,
                strikeouts = EXCLUDED.strikeouts,
                stolen_bases = EXCLUDED.stolen_bases,
                caught_stealing = EXCLUDED.caught_stealing
        """)
        db.execute(stmt, {
            "game_id": game_id, "pid": player_id,
            "pa": stats["plate_appearances"], "ab": stats["at_bats"],
            "r": stats["runs"], "h": stats["hits"],
            "s1": stats["singles"], "d": stats["doubles"],
            "t": stats["triples"], "hr": stats["home_runs"],
            "tb": stats["total_bases"], "rbi": stats["rbi"],
            "bb": stats["walks"], "hbp": stats["hbp"],
            "k": stats["strikeouts"], "sb": stats["stolen_bases"],
            "cs": stats["caught_stealing"],
        })
        count += 1

    for retro_pid, stats in pitching.items():
        if stats.get("innings_pitched", 0) <= 0:
            continue

        player_id = resolve_player_id(db, retrosheet_id=retro_pid)
        if player_id is None:
            logger.debug("Could not resolve pitching player: %s", retro_pid)
            continue

        stmt = text("""
            INSERT INTO mlb_pitching_game_stats (
                game_id, player_id, innings_pitched, hits_allowed, earned_runs,
                walks, strikeouts, home_runs_allowed, batters_faced, pitches,
                strikes, holds, saves, win_flag, quality_start_flag
            ) VALUES (
                :game_id, :pid, :ip, :ha, :er,
                :bb, :k, :hra, :bf, :pitches,
                :strikes, :holds, :saves, :win, :qs
            )
            ON CONFLICT (player_id, game_id) DO UPDATE SET
                innings_pitched = EXCLUDED.innings_pitched,
                hits_allowed = EXCLUDED.hits_allowed,
                earned_runs = EXCLUDED.earned_runs,
                walks = EXCLUDED.walks,
                strikeouts = EXCLUDED.strikeouts,
                home_runs_allowed = EXCLUDED.home_runs_allowed,
                win_flag = EXCLUDED.win_flag,
                quality_start_flag = EXCLUDED.quality_start_flag
        """)
        db.execute(stmt, {
            "game_id": game_id, "pid": player_id,
            "ip": stats["innings_pitched"], "ha": stats["hits_allowed"],
            "er": stats["earned_runs"], "bb": stats["walks"],
            "k": stats["strikeouts"], "hra": stats["home_runs_allowed"],
            "bf": stats.get("batters_faced", 0),
            "pitches": stats.get("pitches", 0),
            "strikes": stats.get("strikes", 0),
            "holds": stats.get("holds", 0),
            "saves": stats.get("saves", 0),
            "win": stats.get("win_flag", False),
            "qs": stats.get("quality_start_flag", False),
        })
        count += 1

    return count


# ---------------------------------------------------------------------------
# Roster file parsing (.ROS)
# ---------------------------------------------------------------------------

def _parse_roster_file(db: Session, filepath: str, season: int) -> None:
    """Parse a Retrosheet roster file and upsert player records.

    Format: playerid,lastname,firstname,bats,throws,team,position
    """
    with open(filepath, "r", encoding="utf-8", errors="replace") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue

            parts = line.split(",")
            if len(parts) < 6:
                continue

            retro_pid = parts[0].strip()
            last_name = parts[1].strip().strip('"')
            first_name = parts[2].strip().strip('"')
            bats = parts[3].strip() or None
            throws = parts[4].strip() or None

            # Upsert the player record
            stmt = text("""
                INSERT INTO mlb_players (retrosheet_id, first_name, last_name, bats, throws)
                VALUES (:retro_id, :first, :last, :bats, :throws)
                ON CONFLICT (retrosheet_id) DO UPDATE SET
                    first_name = EXCLUDED.first_name,
                    last_name = EXCLUDED.last_name,
                    bats = COALESCE(EXCLUDED.bats, mlb_players.bats),
                    throws = COALESCE(EXCLUDED.throws, mlb_players.throws)
                RETURNING player_id
            """)
            result = db.execute(stmt, {
                "retro_id": retro_pid,
                "first": first_name,
                "last": last_name,
                "bats": bats,
                "throws": throws,
            })
            row = result.fetchone()
            internal_pid = row[0]

            # Upsert the player_id_map entry
            stmt2 = text("""
                INSERT INTO player_id_map (retrosheet_id, player_id)
                VALUES (:retro_id, :pid)
                ON CONFLICT (retrosheet_id) DO UPDATE SET
                    player_id = EXCLUDED.player_id
            """)
            db.execute(stmt2, {"retro_id": retro_pid, "pid": internal_pid})


# ---------------------------------------------------------------------------
# Daily log CSV parsing
# ---------------------------------------------------------------------------

def _parse_daily_log_csv(
    db: Session, filepath: str, season: int
) -> Tuple[int, int]:
    """Parse a Retrosheet game log CSV and load raw data + normalized stats.

    Retrosheet game logs have 161 fields per line. Key positions:
    - 0: Date (YYYYMMDD)
    - 3: Visiting team
    - 6: Home team
    - 9-20: Visitor linescore
    - ... many more fields

    We store the full line as raw JSON and extract what we can.
    """
    games_count = 0
    stats_count = 0

    with open(filepath, "r", encoding="utf-8", errors="replace") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue

            parts = line.split(",")
            if len(parts) < 10:
                continue

            # Store raw data
            raw_data = {
                "fields": [p.strip().strip('"') for p in parts],
                "season": season,
            }
            raw_log = RawRetrosheetDailyLog(raw_json=raw_data, season=season)
            db.add(raw_log)

            # Extract game-level info
            date_str = parts[0].strip().strip('"')
            if len(date_str) >= 8:
                game_date = f"{date_str[:4]}-{date_str[4:6]}-{date_str[6:8]}"
            else:
                continue

            visitor_team = parts[3].strip().strip('"') if len(parts) > 3 else ""
            home_team = parts[6].strip().strip('"') if len(parts) > 6 else ""
            game_num = parts[1].strip().strip('"') if len(parts) > 1 else "0"

            retro_game_id = f"{home_team}{date_str}{game_num}"

            _upsert_retro_game(db, retro_game_id, game_date, season)
            games_count += 1

    return games_count, stats_count


def _safe_int(val) -> int:
    """Safely convert a value to int."""
    try:
        return int(str(val).strip().strip('"'))
    except (ValueError, TypeError):
        return 0
