"""MLB Stats API daily ingestion.

Fetches yesterday's game data from the MLB Stats API, normalizes box scores
into the mlb_games, mlb_batting_game_stats, and mlb_pitching_game_stats
tables, and logs ingestion status.
"""

import logging
from datetime import datetime, timedelta
from typing import Optional

import requests
from sqlalchemy import text
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models import IngestLog, MlbGame, MlbBattingGameStat, MlbPitchingGameStat
from app.ingest.player_id_resolver import resolve_or_create_player

logger = logging.getLogger(__name__)

MLB_API_BASE = "https://statsapi.mlb.com/api/v1"


def ingest_mlb_daily(date: Optional[str] = None) -> dict:
    """Fetch yesterday's games from MLB Stats API, normalize, and upsert."""
    db = SessionLocal()
    target_date = date or (datetime.now() - timedelta(days=1)).strftime("%Y-%m-%d")

    log = IngestLog(
        source="mlb_api",
        started_at=datetime.utcnow(),
        status="running",
    )
    db.add(log)
    db.flush()

    try:
        # 1. Fetch schedule for the date
        schedule_resp = requests.get(
            f"{MLB_API_BASE}/schedule",
            params={"sportId": 1, "date": target_date},
            timeout=30,
        )
        schedule_resp.raise_for_status()
        schedule = schedule_resp.json()

        games_processed = 0
        rows_inserted = 0

        for date_entry in schedule.get("dates", []):
            for game in date_entry.get("games", []):
                game_pk = game["gamePk"]
                game_status = game.get("status", {}).get("abstractGameState", "")

                # Only process completed games
                if game_status != "Final":
                    continue

                # 2. Fetch boxscore for each game
                box_resp = requests.get(
                    f"{MLB_API_BASE}/game/{game_pk}/boxscore",
                    timeout=30,
                )
                box_resp.raise_for_status()
                boxscore = box_resp.json()

                # 3. Normalize and upsert
                rows = _normalize_and_upsert(db, game, boxscore, target_date)
                games_processed += 1
                rows_inserted += rows

        log.status = "success"
        log.finished_at = datetime.utcnow()
        log.rows_processed = rows_inserted
        db.commit()

        return {
            "status": "ok",
            "date": target_date,
            "gamesProcessed": games_processed,
            "rowsInserted": rows_inserted,
        }
    except Exception as e:
        log.status = "error"
        log.error = str(e)[:500]
        log.finished_at = datetime.utcnow()
        db.commit()
        raise
    finally:
        db.close()


def _normalize_and_upsert(
    db: Session, game: dict, boxscore: dict, target_date: str
) -> int:
    """Normalize an MLB API boxscore into our schema tables.

    Uses ON CONFLICT upserts for idempotency.
    Returns total rows inserted/updated.
    """
    rows = 0
    game_pk = game["gamePk"]
    season = int(target_date[:4])
    game_date = target_date

    # Upsert the game record
    game_id = _upsert_game(db, game_pk, game_date, season)

    # Process both teams
    for side in ("home", "away"):
        team_data = boxscore.get("teams", {}).get(side, {})
        players = team_data.get("players", {})

        for player_key, player_data in players.items():
            mlb_player_id = str(player_data.get("person", {}).get("id", ""))
            first_name = player_data.get("person", {}).get("firstName", "")
            last_name = player_data.get("person", {}).get("lastName", "")

            if not mlb_player_id:
                continue

            # Resolve or create the player
            internal_pid = resolve_or_create_player(
                db, mlb_id=mlb_player_id,
                first_name=first_name, last_name=last_name,
            )

            stats = player_data.get("stats", {})

            # Process batting stats
            batting = stats.get("batting", {})
            if batting and int(batting.get("plateAppearances", 0)) > 0:
                _upsert_batting_stats(db, game_id, internal_pid, batting)
                rows += 1

            # Process pitching stats
            pitching = stats.get("pitching", {})
            if pitching and float(pitching.get("inningsPitched", "0") or "0") > 0:
                _upsert_pitching_stats(db, game_id, internal_pid, pitching)
                rows += 1

    return rows


def _upsert_game(db: Session, game_pk: int, game_date: str, season: int) -> int:
    """Upsert a game record. Returns the internal game_id."""
    retrosheet_game_id = f"MLB{game_pk}"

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


def _upsert_batting_stats(
    db: Session, game_id: int, player_id: int, batting: dict
) -> None:
    """Upsert batting game stats using ON CONFLICT on (player_id, game_id)."""
    hits = int(batting.get("hits", 0))
    doubles = int(batting.get("doubles", 0))
    triples = int(batting.get("triples", 0))
    home_runs = int(batting.get("homeRuns", 0))
    singles = hits - doubles - triples - home_runs
    total_bases = singles + (2 * doubles) + (3 * triples) + (4 * home_runs)

    stmt = text("""
        INSERT INTO mlb_batting_game_stats (
            game_id, player_id, plate_appearances, at_bats, runs, hits,
            singles, doubles, triples, home_runs, total_bases, rbi,
            walks, hbp, strikeouts, stolen_bases, caught_stealing
        ) VALUES (
            :game_id, :player_id, :pa, :ab, :runs, :hits,
            :singles, :doubles, :triples, :hr, :tb, :rbi,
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
        "game_id": game_id,
        "player_id": player_id,
        "pa": int(batting.get("plateAppearances", 0)),
        "ab": int(batting.get("atBats", 0)),
        "runs": int(batting.get("runs", 0)),
        "hits": hits,
        "singles": singles,
        "doubles": doubles,
        "triples": triples,
        "hr": home_runs,
        "tb": total_bases,
        "rbi": int(batting.get("rbi", 0)),
        "bb": int(batting.get("baseOnBalls", 0)),
        "hbp": int(batting.get("hitByPitch", 0)),
        "k": int(batting.get("strikeOuts", 0)),
        "sb": int(batting.get("stolenBases", 0)),
        "cs": int(batting.get("caughtStealing", 0)),
    })


def _upsert_pitching_stats(
    db: Session, game_id: int, player_id: int, pitching: dict
) -> None:
    """Upsert pitching game stats using ON CONFLICT on (player_id, game_id)."""
    ip_str = pitching.get("inningsPitched", "0")
    ip = float(ip_str) if ip_str else 0.0

    # Quality start: >= 6 IP and <= 3 ER
    earned_runs = int(pitching.get("earnedRuns", 0))
    quality_start = ip >= 6.0 and earned_runs <= 3

    stmt = text("""
        INSERT INTO mlb_pitching_game_stats (
            game_id, player_id, innings_pitched, hits_allowed, earned_runs,
            walks, strikeouts, home_runs_allowed, batters_faced, pitches,
            strikes, holds, saves, win_flag, quality_start_flag
        ) VALUES (
            :game_id, :player_id, :ip, :ha, :er,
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
            batters_faced = EXCLUDED.batters_faced,
            pitches = EXCLUDED.pitches,
            strikes = EXCLUDED.strikes,
            holds = EXCLUDED.holds,
            saves = EXCLUDED.saves,
            win_flag = EXCLUDED.win_flag,
            quality_start_flag = EXCLUDED.quality_start_flag
    """)
    db.execute(stmt, {
        "game_id": game_id,
        "player_id": player_id,
        "ip": ip,
        "ha": int(pitching.get("hits", 0)),
        "er": earned_runs,
        "bb": int(pitching.get("baseOnBalls", 0)),
        "k": int(pitching.get("strikeOuts", 0)),
        "hra": int(pitching.get("homeRuns", 0)),
        "bf": int(pitching.get("battersFaced", 0)),
        "pitches": int(pitching.get("numberOfPitches", 0)),
        "strikes": int(pitching.get("strikes", 0)),
        "holds": int(pitching.get("holds", 0)),
        "saves": int(pitching.get("saves", 0)),
        "win": pitching.get("wins", 0) == 1 if isinstance(pitching.get("wins"), int) else False,
        "qs": quality_start,
    })
