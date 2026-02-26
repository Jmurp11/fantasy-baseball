# Prompt 02 — Python FastAPI Analytics Service

## Overview

Create a Python FastAPI service that provides the analytical engine and data ingestion pipeline for the Fantasy Baseball application. This service exposes 5 HTTP endpoints consumed by the NestJS backend:

1. **POST /projections/rebuild** — Rebuild rest-of-season player projections using a weighted formula
2. **POST /simulation/run** — Run a Monte Carlo simulation for a weekly matchup
3. **POST /trades/evaluate** — Evaluate a proposed trade using projection impact analysis
4. **POST /ingest/mlb** — Fetch and ingest yesterday's game data from the MLB Stats API
5. **POST /ingest/retrosheet** — Bulk-load historical data from Retrosheet event/roster files

The service connects directly to the same PostgreSQL database as the NestJS backend and reads/writes projection, simulation, and raw ingestion data.

## Directory Layout

```
analytics-service/
├── app/
│   ├── __init__.py
│   ├── main.py                    # FastAPI app, route registration
│   ├── config.py                  # Environment config (DATABASE_URL, etc.)
│   ├── database.py                # SQLAlchemy engine & session factory
│   ├── models.py                  # SQLAlchemy ORM models (all tables)
│   ├── projections/
│   │   ├── __init__.py
│   │   ├── rebuild.py             # rebuild_projections() logic
│   │   └── schemas.py             # Pydantic request/response models
│   ├── simulation/
│   │   ├── __init__.py
│   │   ├── run.py                 # run_simulation() Monte Carlo logic
│   │   └── schemas.py
│   ├── trades/
│   │   ├── __init__.py
│   │   ├── evaluate.py            # evaluate_trade() logic
│   │   └── schemas.py
│   ├── ingest/
│   │   ├── __init__.py
│   │   ├── mlb_api.py             # MLB Stats API daily ingestion
│   │   ├── retrosheet_loader.py   # Retrosheet historical bulk loader
│   │   ├── player_id_resolver.py  # Cross-source player ID mapping
│   │   └── schemas.py
│   └── utils/
│       ├── __init__.py
│       └── stats.py               # Shared stat calculation helpers
├── tests/
│   ├── __init__.py
│   ├── test_projections.py
│   ├── test_simulation.py
│   ├── test_trades.py
│   └── test_ingest.py
├── requirements.txt
└── Dockerfile
```

## Dependencies

Create `analytics-service/requirements.txt`:

```
fastapi
uvicorn[standard]
pandas
numpy
scipy
scikit-learn
psycopg2-binary
sqlalchemy
pydantic
pytest
httpx
requests
```

## Implementation Details

### `app/config.py`

```python
import os

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql://postgres:postgres@db:5432/baseball"
)
```

### `app/database.py`

```python
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from app.config import DATABASE_URL

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
```

### `app/models.py`

Create SQLAlchemy models mapping to the same PostgreSQL tables defined in `01-database.md`. Key models needed by the analytics service:

```python
from sqlalchemy import Column, Integer, BigInteger, String, Numeric, Date, DateTime, Boolean, ForeignKey
from sqlalchemy.dialects.postgresql import UUID, JSONB
from app.database import Base
import uuid

class MlbPlayer(Base):
    __tablename__ = "mlb_players"
    player_id = Column(Integer, primary_key=True, autoincrement=True)
    retrosheet_id = Column(String(20), unique=True)
    mlb_id = Column(String(20))
    first_name = Column(String(100))
    last_name = Column(String(100))
    bats = Column(String(1))
    throws = Column(String(1))
    birth_date = Column(Date)
    debut_date = Column(Date)

class MlbGame(Base):
    __tablename__ = "mlb_games"
    game_id = Column(BigInteger, primary_key=True, autoincrement=True)
    retrosheet_game_id = Column(String(20), unique=True)
    game_date = Column(Date, nullable=False)
    season = Column(Integer, nullable=False)

class MlbBattingGameStat(Base):
    __tablename__ = "mlb_batting_game_stats"
    id = Column(BigInteger, primary_key=True, autoincrement=True)
    game_id = Column(BigInteger, ForeignKey("mlb_games.game_id"))
    player_id = Column(Integer, ForeignKey("mlb_players.player_id"))
    team_id = Column(Integer)
    plate_appearances = Column(Integer)
    at_bats = Column(Integer)
    runs = Column(Integer)
    hits = Column(Integer)
    singles = Column(Integer)
    doubles = Column(Integer)
    triples = Column(Integer)
    home_runs = Column(Integer)
    total_bases = Column(Integer)
    rbi = Column(Integer)
    walks = Column(Integer)
    hbp = Column(Integer)
    strikeouts = Column(Integer)
    stolen_bases = Column(Integer)
    caught_stealing = Column(Integer)

class MlbPitchingGameStat(Base):
    __tablename__ = "mlb_pitching_game_stats"
    id = Column(BigInteger, primary_key=True, autoincrement=True)
    game_id = Column(BigInteger, ForeignKey("mlb_games.game_id"))
    player_id = Column(Integer, ForeignKey("mlb_players.player_id"))
    team_id = Column(Integer)
    innings_pitched = Column(Numeric(4, 1))
    hits_allowed = Column(Integer)
    earned_runs = Column(Integer)
    walks = Column(Integer)
    strikeouts = Column(Integer)
    home_runs_allowed = Column(Integer)
    batters_faced = Column(Integer)
    pitches = Column(Integer)
    strikes = Column(Integer)
    holds = Column(Integer, default=0)
    saves = Column(Integer, default=0)
    win_flag = Column(Boolean, default=False)
    quality_start_flag = Column(Boolean, default=False)

class PlayerRestOfSeasonProjection(Base):
    __tablename__ = "player_rest_of_season_projections"
    projection_id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    player_id = Column(Integer, ForeignKey("mlb_players.player_id"))
    season = Column(Integer)
    created_at = Column(DateTime)
    proj_runs = Column(Numeric)
    proj_hits = Column(Numeric)
    proj_hr = Column(Numeric)
    proj_rbi = Column(Numeric)
    proj_avg = Column(Numeric)
    proj_sb = Column(Numeric)
    proj_ops = Column(Numeric)
    proj_wins = Column(Numeric)
    proj_strikeouts = Column(Numeric)
    proj_era = Column(Numeric)
    proj_whip = Column(Numeric)
    proj_saves_holds = Column(Numeric)
    proj_quality_starts = Column(Numeric)

class PlayerWeeklyProjection(Base):
    __tablename__ = "player_weekly_projections"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    player_id = Column(Integer, ForeignKey("mlb_players.player_id"))
    league_id = Column(UUID(as_uuid=True))
    week_start = Column(Date)
    week_end = Column(Date)
    exp_games = Column(Integer)
    exp_starts = Column(Integer)
    proj_runs = Column(Numeric)
    proj_hits = Column(Numeric)
    proj_hr = Column(Numeric)
    proj_rbi = Column(Numeric)
    proj_avg = Column(Numeric)
    proj_sb = Column(Numeric)
    proj_ops = Column(Numeric)
    proj_wins = Column(Numeric)
    proj_strikeouts = Column(Numeric)
    proj_era = Column(Numeric)
    proj_whip = Column(Numeric)
    proj_saves_holds = Column(Numeric)
    proj_quality_starts = Column(Numeric)

class FantasyLeague(Base):
    __tablename__ = "fantasy_leagues"
    league_id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    yahoo_league_id = Column(String(50), unique=True)
    name = Column(String(255))
    season = Column(Integer)

class FantasyTeam(Base):
    __tablename__ = "fantasy_teams"
    team_id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    league_id = Column(UUID(as_uuid=True), ForeignKey("fantasy_leagues.league_id"))
    yahoo_team_id = Column(String(50))
    team_name = Column(String(255))

class FantasyRoster(Base):
    __tablename__ = "fantasy_rosters"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    league_id = Column(UUID(as_uuid=True), ForeignKey("fantasy_leagues.league_id"))
    team_id = Column(UUID(as_uuid=True), ForeignKey("fantasy_teams.team_id"))
    player_id = Column(Integer, ForeignKey("mlb_players.player_id"))
    position = Column(String(10))
    is_active = Column(Boolean, default=True)
    roster_date = Column(Date)

class MatchupSimulation(Base):
    __tablename__ = "matchup_simulations"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    league_id = Column(UUID(as_uuid=True), ForeignKey("fantasy_leagues.league_id"))
    week = Column(Integer)
    team_id = Column(UUID(as_uuid=True), ForeignKey("fantasy_teams.team_id"))
    win_probability = Column(Numeric)
    category_win_probs = Column(JSONB)
    created_at = Column(DateTime)

# ---- Data Ingestion Tables ----

class RawRetrosheetDailyLog(Base):
    __tablename__ = "raw_retrosheet_daily_logs"
    id = Column(BigInteger, primary_key=True, autoincrement=True)
    raw_json = Column(JSONB)
    season = Column(Integer)

class PlayerIdMap(Base):
    __tablename__ = "player_id_map"
    id = Column(Integer, primary_key=True, autoincrement=True)
    retrosheet_id = Column(String(20))
    mlb_id = Column(String(20))
    yahoo_id = Column(String(50))
    player_id = Column(Integer, ForeignKey("mlb_players.player_id"))

class IngestLog(Base):
    __tablename__ = "ingest_log"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    source = Column(String(50))
    started_at = Column(DateTime)
    finished_at = Column(DateTime)
    status = Column(String(20))
    rows_processed = Column(Integer)
    error = Column(String)
```

### `app/main.py`

```python
from fastapi import FastAPI
from app.projections.rebuild import rebuild_projections
from app.simulation.run import run_simulation
from app.trades.evaluate import evaluate_trade
from app.ingest.mlb_api import ingest_mlb_daily
from app.ingest.retrosheet_loader import ingest_retrosheet
from app.projections.schemas import RebuildRequest, RebuildResponse
from app.simulation.schemas import SimulationRequest, SimulationResponse
from app.trades.schemas import TradeRequest, TradeResponse
from app.ingest.schemas import MlbIngestRequest, MlbIngestResponse, RetrosheetIngestRequest, RetrosheetIngestResponse

app = FastAPI(title="Fantasy Baseball Analytics Service")

@app.post("/projections/rebuild", response_model=RebuildResponse)
def rebuild(payload: RebuildRequest):
    return rebuild_projections(payload.leagueId)

@app.post("/simulation/run", response_model=SimulationResponse)
def simulate(payload: SimulationRequest):
    return run_simulation(payload.leagueId, payload.week)

@app.post("/trades/evaluate", response_model=TradeResponse)
def trade(payload: TradeRequest):
    return evaluate_trade(payload)

@app.post("/ingest/mlb", response_model=MlbIngestResponse)
def ingest_mlb(payload: MlbIngestRequest):
    return ingest_mlb_daily(payload.date)

@app.post("/ingest/retrosheet", response_model=RetrosheetIngestResponse)
def ingest_retro(payload: RetrosheetIngestRequest):
    return ingest_retrosheet(payload.directory, payload.seasons)

@app.get("/health")
def health():
    return {"status": "ok"}
```

### Endpoint 1: POST /projections/rebuild

**Request/Response Contract:**

```python
# projections/schemas.py
from pydantic import BaseModel
from typing import List, Optional

class RebuildRequest(BaseModel):
    leagueId: str

class PlayerProjectionResult(BaseModel):
    playerId: int
    projHits: float
    projHr: float
    projRbi: float
    projAvg: float
    projSb: float
    projOps: float
    projWins: float
    projStrikeouts: float
    projEra: float
    projWhip: float
    projSavesHolds: float
    projQualityStarts: float

class RebuildResponse(BaseModel):
    status: str
    playersProjected: int
```

**Projection Engine (`projections/rebuild.py`):**

```python
import pandas as pd
import numpy as np
from datetime import datetime, timedelta
from sqlalchemy import text
from app.database import SessionLocal

WEIGHTS = {
    "last_year": 0.5,
    "last_30": 0.3,
    "career": 0.2,
}

BATTING_CATEGORIES = ["runs", "hits", "hr", "rbi", "sb", "total_bases"]
RATE_CATEGORIES = ["avg", "ops"]
PITCHING_CATEGORIES = ["wins", "strikeouts", "saves_holds", "quality_starts"]
PITCHING_RATE_CATEGORIES = ["era", "whip"]

def rebuild_projections(league_id: str):
    db = SessionLocal()
    try:
        # 1. Query all players on active rosters + free agents in the league
        # 2. For each player, pull three stat windows:
        #    - last_year: full previous season stats
        #    - last_30: last 30 days of game stats
        #    - career: career averages per season
        # 3. Apply weighted_projection() to each counting stat category
        # 4. For rate stats (AVG, OPS, ERA, WHIP), compute from weighted counting stats
        # 5. Upsert into player_rest_of_season_projections table

        players = get_active_players(db, league_id)
        projected_count = 0

        for player in players:
            last_year = get_last_year_stats(db, player.player_id)
            last_30 = get_last_30_stats(db, player.player_id)
            career = get_career_stats(db, player.player_id)

            projection = compute_weighted_projection(last_year, last_30, career)
            save_projection(db, player.player_id, league_id, projection)
            projected_count += 1

        db.commit()
        return {"status": "ok", "playersProjected": projected_count}
    finally:
        db.close()

def weighted_projection(last_year: float, last_30: float, career: float) -> float:
    """Core formula: 50% last season, 30% last 30 days, 20% career average."""
    return (WEIGHTS["last_year"] * last_year +
            WEIGHTS["last_30"] * last_30 +
            WEIGHTS["career"] * career)
```

Key DB queries to implement:
- **Last year stats**: `SELECT SUM(hits), SUM(home_runs), ... FROM mlb_batting_game_stats bgs JOIN mlb_games g ON bgs.game_id = g.game_id WHERE bgs.player_id = :pid AND g.season = :last_season`
- **Last 30 days**: Same query but `WHERE g.game_date >= :thirty_days_ago`
- **Career**: `SELECT AVG(season_totals) FROM (... GROUP BY season) sub`
- **Pitching**: Same pattern against `mlb_pitching_game_stats`

### Endpoint 2: POST /simulation/run

**Request/Response Contract:**

```python
# simulation/schemas.py
from pydantic import BaseModel
from typing import Dict

class SimulationRequest(BaseModel):
    leagueId: str
    week: int

class SimulationResponse(BaseModel):
    leagueId: str
    week: int
    matchups: list  # List of matchup results with win probabilities
```

**Monte Carlo Simulation (`simulation/run.py`):**

```python
import numpy as np
from app.database import SessionLocal

SIMS = 10_000

BATTING_CATS = ["runs", "hr", "rbi", "avg", "sb", "ops"]
PITCHING_CATS = ["wins", "strikeouts", "era", "whip", "saves_holds", "quality_starts"]
ALL_CATS = BATTING_CATS + PITCHING_CATS

# For ERA and WHIP, lower is better
LOWER_IS_BETTER = {"era", "whip"}

def simulate_category(mean_a: float, std_a: float, mean_b: float, std_b: float) -> float:
    """Run 10K Monte Carlo iterations comparing two teams in one category.
    Returns team A's win probability (0.0 to 1.0)."""
    a_samples = np.random.normal(mean_a, std_a, SIMS)
    b_samples = np.random.normal(mean_b, std_b, SIMS)
    return float(np.mean(a_samples > b_samples))

def run_simulation(league_id: str, week: int):
    db = SessionLocal()
    try:
        # 1. Get all matchups for this league/week from fantasy_matchups
        # 2. For each matchup (team_a vs team_b):
        #    a. Get roster for each team
        #    b. Load weekly projections for each player
        #    c. Aggregate team-level projected stats (sum counting, weighted-avg rates)
        #    d. Compute std_dev from historical variance
        #    e. Run simulate_category() for each of the 12 categories
        #    f. For LOWER_IS_BETTER cats, invert (team wins if they're lower)
        #    g. Overall win_probability = categories_won / total_categories
        # 3. Save results to matchup_simulations table
        # 4. Return results

        matchups = get_week_matchups(db, league_id, week)
        results = []

        for matchup in matchups:
            team_a_stats = aggregate_team_projections(db, matchup.team_a, week)
            team_b_stats = aggregate_team_projections(db, matchup.team_b, week)

            category_probs = {}
            for cat in ALL_CATS:
                prob = simulate_category(
                    team_a_stats[cat]["mean"], team_a_stats[cat]["std"],
                    team_b_stats[cat]["mean"], team_b_stats[cat]["std"]
                )
                # For ERA/WHIP, lower is better, so invert
                if cat in LOWER_IS_BETTER:
                    prob = 1.0 - prob
                category_probs[cat] = round(prob, 4)

            overall_win_prob = sum(category_probs.values()) / len(category_probs)

            save_simulation_result(db, league_id, week, matchup,
                                   overall_win_prob, category_probs)
            results.append({
                "teamA": str(matchup.team_a),
                "teamB": str(matchup.team_b),
                "winProbability": round(overall_win_prob, 4),
                "categoryWinProbs": category_probs,
            })

        db.commit()
        return {"leagueId": league_id, "week": week, "matchups": results}
    finally:
        db.close()
```

### Endpoint 3: POST /trades/evaluate

**Request/Response Contract:**

```python
# trades/schemas.py
from pydantic import BaseModel
from typing import List

class TradeRequest(BaseModel):
    leagueId: str
    teamId: str
    sendPlayerIds: List[int]
    receivePlayerIds: List[int]

class TradeResponse(BaseModel):
    recommendation: str          # "accept", "reject", "neutral"
    netProjectionImpact: dict    # Category-level deltas
    riskFactors: List[str]       # e.g., "losing top-5 HR producer"
```

**Trade Evaluation (`trades/evaluate.py`):**

```python
def evaluate_trade(payload):
    db = SessionLocal()
    try:
        # 1. Load current ROS projections for all players involved
        # 2. Compute net impact per category:
        #    delta[cat] = sum(receive_proj[cat]) - sum(send_proj[cat])
        # 3. Assess risk factors:
        #    - Losing a top producer in any category
        #    - Positional scarcity (losing your only closer, etc.)
        #    - Injury risk (could integrate external data later)
        # 4. Generate recommendation:
        #    - "accept" if net positive in majority of categories
        #    - "reject" if net negative in majority
        #    - "neutral" otherwise

        send_projections = get_projections_for_players(db, payload.sendPlayerIds)
        receive_projections = get_projections_for_players(db, payload.receivePlayerIds)

        net_impact = compute_net_impact(send_projections, receive_projections)
        risk_factors = assess_risks(db, payload.teamId, payload.sendPlayerIds)
        recommendation = determine_recommendation(net_impact)

        return {
            "recommendation": recommendation,
            "netProjectionImpact": net_impact,
            "riskFactors": risk_factors,
        }
    finally:
        db.close()
```

### Endpoint 4: POST /ingest/mlb

**Request/Response Contract:**

```python
# ingest/schemas.py
from pydantic import BaseModel
from typing import Optional, List

class MlbIngestRequest(BaseModel):
    date: Optional[str] = None  # YYYY-MM-DD, defaults to yesterday

class MlbIngestResponse(BaseModel):
    status: str
    date: str
    gamesProcessed: int
    rowsInserted: int

class RetrosheetIngestRequest(BaseModel):
    directory: str               # Path to Retrosheet files directory
    seasons: Optional[List[int]] = None  # Filter to specific seasons

class RetrosheetIngestResponse(BaseModel):
    status: str
    seasonsProcessed: List[int]
    totalGames: int
    totalPlayerStats: int
```

**MLB Stats API Daily Ingestion (`ingest/mlb_api.py`):**

```python
import requests
from datetime import datetime, timedelta
from sqlalchemy import text
from app.database import SessionLocal
from app.models import IngestLog

MLB_API_BASE = "https://statsapi.mlb.com/api/v1"

def ingest_mlb_daily(date: str = None):
    """Fetch yesterday's games from MLB Stats API, normalize, and upsert."""
    db = SessionLocal()
    target_date = date or (datetime.now() - timedelta(days=1)).strftime("%Y-%m-%d")

    log = IngestLog(source="mlb_api", started_at=datetime.now(), status="running")
    db.add(log)
    db.flush()

    try:
        # 1. Fetch schedule for the date
        schedule = requests.get(
            f"{MLB_API_BASE}/schedule",
            params={"sportId": 1, "date": target_date}
        ).json()

        games_processed = 0
        rows_inserted = 0

        for date_entry in schedule.get("dates", []):
            for game in date_entry.get("games", []):
                game_pk = game["gamePk"]

                # 2. Fetch boxscore for each game
                boxscore = requests.get(
                    f"{MLB_API_BASE}/game/{game_pk}/boxscore"
                ).json()

                # 3. Normalize into mlb_games, mlb_batting_game_stats, mlb_pitching_game_stats
                #    Use player_id_map to resolve MLB IDs → internal player_id
                #    Upsert with ON CONFLICT:
                #      - mlb_games: conflict on retrosheet_game_id (use gamePk as fallback)
                #      - batting/pitching: conflict on (player_id, game_id)
                rows = normalize_and_upsert(db, game, boxscore, target_date)
                games_processed += 1
                rows_inserted += rows

        log.status = "success"
        log.finished_at = datetime.now()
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
        log.error = str(e)
        log.finished_at = datetime.now()
        db.commit()
        raise
    finally:
        db.close()
```

**Key implementation details for `normalize_and_upsert()`:**
- Map MLB API player IDs to internal `player_id` via `player_id_map` table
- Create player records in `mlb_players` if they don't exist yet (new callups)
- Use idempotent upserts: `INSERT ... ON CONFLICT (retrosheet_game_id) DO UPDATE SET ...`
- For player stats: conflict target is `(player_id, game_id)` — requires a unique constraint (add to schema if not present)

### Endpoint 5: POST /ingest/retrosheet

**Retrosheet Historical Loader (`ingest/retrosheet_loader.py`):**

```python
import os
import json
from datetime import datetime
from app.database import SessionLocal
from app.models import RawRetrosheetDailyLog, IngestLog

def ingest_retrosheet(directory: str, seasons: list = None):
    """Bulk-load Retrosheet event files, daily logs, and roster files."""
    db = SessionLocal()

    log = IngestLog(source="retrosheet", started_at=datetime.now(), status="running")
    db.add(log)
    db.flush()

    try:
        # 1. Scan directory for supported file types:
        #    - .EVN/.EVA (event files, NL/AL)
        #    - Daily log files
        #    - .ROS (roster files)
        # 2. Parse each file:
        #    - Store raw data into raw_retrosheet_daily_logs (raw_json, season)
        #    - Parse and normalize into structured tables:
        #      a. Roster files → mlb_players, mlb_teams, player_id_map
        #      b. Event/daily log files → mlb_games, mlb_batting_game_stats,
        #         mlb_pitching_game_stats
        # 3. Use idempotent upserts throughout
        # 4. Populate player_id_map with retrosheet_id ↔ player_id mappings

        processed_seasons = []
        total_games = 0
        total_stats = 0

        for filename in sorted(os.listdir(directory)):
            filepath = os.path.join(directory, filename)
            season = extract_season_from_filename(filename)

            if seasons and season not in seasons:
                continue

            if filename.endswith(('.EVN', '.EVA')):
                games, stats = parse_event_file(db, filepath, season)
                total_games += games
                total_stats += stats
            elif filename.endswith('.ROS'):
                parse_roster_file(db, filepath, season)
            # Also handle daily log CSVs

            if season not in processed_seasons:
                processed_seasons.append(season)

        log.status = "success"
        log.finished_at = datetime.now()
        log.rows_processed = total_games + total_stats
        db.commit()

        return {
            "status": "ok",
            "seasonsProcessed": sorted(processed_seasons),
            "totalGames": total_games,
            "totalPlayerStats": total_stats,
        }
    except Exception as e:
        log.status = "error"
        log.error = str(e)
        log.finished_at = datetime.now()
        db.commit()
        raise
    finally:
        db.close()
```

### Player ID Resolution (`ingest/player_id_resolver.py`)

```python
from app.database import SessionLocal
from app.models import PlayerIdMap, MlbPlayer

def resolve_player_id(db, retrosheet_id: str = None, mlb_id: str = None) -> int:
    """Look up internal player_id from any external ID source.
    Creates a new mapping if the player exists but mapping doesn't."""
    query = db.query(PlayerIdMap)
    if retrosheet_id:
        mapping = query.filter(PlayerIdMap.retrosheet_id == retrosheet_id).first()
    elif mlb_id:
        mapping = query.filter(PlayerIdMap.mlb_id == mlb_id).first()
    else:
        return None

    if mapping:
        return mapping.player_id

    # Player not mapped yet — try to match by retrosheet_id on mlb_players table
    if retrosheet_id:
        player = db.query(MlbPlayer).filter(
            MlbPlayer.retrosheet_id == retrosheet_id
        ).first()
        if player:
            new_map = PlayerIdMap(
                retrosheet_id=retrosheet_id,
                player_id=player.player_id
            )
            db.add(new_map)
            db.flush()
            return player.player_id

    return None  # Unresolvable — log a warning
```

## Dockerfile

Create `analytics-service/Dockerfile`:

```dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY ./app ./app

EXPOSE 8000

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

## Testing Approach

Use `pytest` with `httpx.AsyncClient` for integration tests:

```python
# tests/test_projections.py
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_health():
    response = client.get("/health")
    assert response.status_code == 200

def test_rebuild_projections():
    response = client.post("/projections/rebuild", json={"leagueId": "test-league"})
    assert response.status_code == 200
    assert "playersProjected" in response.json()

# tests/test_simulation.py
def test_simulate_category():
    from app.simulation.run import simulate_category
    prob = simulate_category(10, 2, 8, 2)
    assert 0.5 < prob < 1.0  # team A should win most of the time with higher mean

def test_simulate_category_equal():
    from app.simulation.run import simulate_category
    prob = simulate_category(10, 2, 10, 2)
    assert 0.4 < prob < 0.6  # roughly 50/50 with equal means
```

Run tests:
```bash
cd analytics-service
pytest tests/ -v
```

## Cross-Service Dependencies

- **Database**: This service reads and writes directly to PostgreSQL. It expects all tables from `01-database.md` to exist.
- **MLB Stats API**: External dependency for daily stat ingestion (`https://statsapi.mlb.com/api/v1`). No authentication required.
- **NestJS Backend**: The NestJS `AnalyticsService` (see `03-nestjs-backend.md`) calls this service's 5 endpoints via HTTP. The service hostname inside Docker is `analytics` on port `8000`.
- **No dependency on Angular**: This service has no frontend awareness.

## Verification Checklist

- [ ] FastAPI app starts without errors (`uvicorn app.main:app`)
- [ ] `/health` returns 200
- [ ] `/projections/rebuild` accepts `{ leagueId }` and returns `{ status, playersProjected }`
- [ ] `/simulation/run` accepts `{ leagueId, week }` and returns per-category win probabilities
- [ ] `/trades/evaluate` accepts `{ leagueId, teamId, sendPlayerIds, receivePlayerIds }` and returns recommendation
- [ ] `/ingest/mlb` accepts `{ date? }` and returns `{ status, date, gamesProcessed, rowsInserted }`
- [ ] `/ingest/retrosheet` accepts `{ directory, seasons? }` and returns `{ status, seasonsProcessed, totalGames, totalPlayerStats }`
- [ ] MLB Stats API calls use correct endpoints (`/schedule`, `/game/{gamePk}/boxscore`)
- [ ] Retrosheet loader stores raw data in `raw_retrosheet_daily_logs` before normalizing
- [ ] Player ID mapping resolves Retrosheet ↔ MLB ↔ Yahoo IDs via `player_id_map`
- [ ] All ingestion operations are logged to `ingest_log` table with status, timing, and error info
- [ ] Upserts are idempotent (safe to re-run without duplicating data)
- [ ] SQLAlchemy models match the DB schema from `01-database.md` (including 3 ingestion tables)
- [ ] Weighted projection formula is `0.5 * last_year + 0.3 * last_30 + 0.2 * career`
- [ ] Monte Carlo uses 10,000 iterations per category
- [ ] ERA and WHIP are treated as "lower is better" in simulation
- [ ] Docker image builds successfully
