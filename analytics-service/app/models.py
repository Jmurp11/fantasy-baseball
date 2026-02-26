from sqlalchemy import (
    Column, Integer, BigInteger, String, Numeric, Date, DateTime,
    Boolean, ForeignKey, Text,
)
from sqlalchemy.dialects.postgresql import UUID, JSONB
from app.database import Base
import uuid


class MlbTeam(Base):
    __tablename__ = "mlb_teams"
    team_id = Column(Integer, primary_key=True, autoincrement=True)
    retrosheet_id = Column(String(10), unique=True)
    name = Column(String(100))
    league = Column(String(10))
    division = Column(String(20))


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
    park_id = Column(String(20))
    home_team_id = Column(Integer, ForeignKey("mlb_teams.team_id"))
    away_team_id = Column(Integer, ForeignKey("mlb_teams.team_id"))
    attendance = Column(Integer)
    day_night = Column(String(5))
    temperature = Column(Integer)
    wind_speed = Column(Integer)
    wind_direction = Column(String(20))
    weather = Column(String(50))


class MlbBattingGameStat(Base):
    __tablename__ = "mlb_batting_game_stats"
    id = Column(BigInteger, primary_key=True, autoincrement=True)
    game_id = Column(BigInteger, ForeignKey("mlb_games.game_id"))
    player_id = Column(Integer, ForeignKey("mlb_players.player_id"))
    team_id = Column(Integer, ForeignKey("mlb_teams.team_id"))
    lineup_position = Column(Integer)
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
    gidp = Column(Integer)


class MlbPitchingGameStat(Base):
    __tablename__ = "mlb_pitching_game_stats"
    id = Column(BigInteger, primary_key=True, autoincrement=True)
    game_id = Column(BigInteger, ForeignKey("mlb_games.game_id"))
    player_id = Column(Integer, ForeignKey("mlb_players.player_id"))
    team_id = Column(Integer, ForeignKey("mlb_teams.team_id"))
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
    playoff_start_week = Column(Integer, default=22)
    playoff_teams = Column(Integer, default=6)
    teams_count = Column(Integer, default=12)
    weekly_acquisition_limit = Column(Integer, default=7)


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


class FantasyMatchup(Base):
    __tablename__ = "fantasy_matchups"
    matchup_id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    league_id = Column(UUID(as_uuid=True), ForeignKey("fantasy_leagues.league_id"))
    week = Column(Integer)
    team_a = Column(UUID(as_uuid=True), ForeignKey("fantasy_teams.team_id"))
    team_b = Column(UUID(as_uuid=True), ForeignKey("fantasy_teams.team_id"))
    team_a_wins = Column(Integer)
    team_b_wins = Column(Integer)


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
    error = Column(Text)
