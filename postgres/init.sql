-- ============================================================
-- EXTENSIONS
-- ============================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- MLB CORE DOMAIN
-- ============================================================

CREATE TABLE mlb_teams (
    team_id SERIAL PRIMARY KEY,
    retrosheet_id VARCHAR(10) UNIQUE,
    name VARCHAR(100),
    league VARCHAR(10),
    division VARCHAR(20)
);

CREATE TABLE mlb_players (
    player_id SERIAL PRIMARY KEY,
    retrosheet_id VARCHAR(20) UNIQUE,
    mlb_id VARCHAR(20),
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    bats CHAR(1),
    throws CHAR(1),
    birth_date DATE,
    debut_date DATE
);

CREATE INDEX idx_mlb_players_retro ON mlb_players(retrosheet_id);

-- ============================================================
-- MLB GAMES
-- ============================================================

CREATE TABLE mlb_games (
    game_id BIGSERIAL PRIMARY KEY,
    retrosheet_game_id VARCHAR(20) UNIQUE,
    game_date DATE NOT NULL,
    season INT NOT NULL,
    park_id VARCHAR(20),
    home_team_id INT REFERENCES mlb_teams(team_id),
    away_team_id INT REFERENCES mlb_teams(team_id),
    attendance INT,
    day_night VARCHAR(5),
    temperature INT,
    wind_speed INT,
    wind_direction VARCHAR(20),
    weather VARCHAR(50)
);

CREATE INDEX idx_mlb_games_date ON mlb_games(game_date);
CREATE INDEX idx_mlb_games_season ON mlb_games(season);

-- ============================================================
-- MLB BATTING GAME STATS
-- ============================================================

CREATE TABLE mlb_batting_game_stats (
    id BIGSERIAL PRIMARY KEY,
    game_id BIGINT REFERENCES mlb_games(game_id),
    player_id INT REFERENCES mlb_players(player_id),
    team_id INT REFERENCES mlb_teams(team_id),
    lineup_position INT,
    plate_appearances INT,
    at_bats INT,
    runs INT,
    hits INT,
    singles INT,
    doubles INT,
    triples INT,
    home_runs INT,
    total_bases INT,
    rbi INT,
    walks INT,
    hbp INT,
    strikeouts INT,
    stolen_bases INT,
    caught_stealing INT,
    gidp INT
);

CREATE UNIQUE INDEX idx_batting_player_game ON mlb_batting_game_stats(player_id, game_id);

-- ============================================================
-- MLB PITCHING GAME STATS
-- ============================================================

CREATE TABLE mlb_pitching_game_stats (
    id BIGSERIAL PRIMARY KEY,
    game_id BIGINT REFERENCES mlb_games(game_id),
    player_id INT REFERENCES mlb_players(player_id),
    team_id INT REFERENCES mlb_teams(team_id),
    innings_pitched NUMERIC(4,1),
    hits_allowed INT,
    earned_runs INT,
    walks INT,
    strikeouts INT,
    home_runs_allowed INT,
    batters_faced INT,
    pitches INT,
    strikes INT,
    holds INT DEFAULT 0,
    saves INT DEFAULT 0,
    win_flag BOOLEAN DEFAULT FALSE,
    quality_start_flag BOOLEAN DEFAULT FALSE
);

CREATE UNIQUE INDEX idx_pitching_player_game ON mlb_pitching_game_stats(player_id, game_id);

-- ============================================================
-- PROJECTION LAYER
-- ============================================================

CREATE TABLE player_rest_of_season_projections (
    projection_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    player_id INT REFERENCES mlb_players(player_id),
    season INT,
    created_at TIMESTAMP DEFAULT NOW(),

    proj_runs NUMERIC,
    proj_hits NUMERIC,
    proj_hr NUMERIC,
    proj_rbi NUMERIC,
    proj_avg NUMERIC,
    proj_sb NUMERIC,
    proj_ops NUMERIC,

    proj_wins NUMERIC,
    proj_strikeouts NUMERIC,
    proj_era NUMERIC,
    proj_whip NUMERIC,
    proj_saves_holds NUMERIC,
    proj_quality_starts NUMERIC
);

CREATE INDEX idx_ros_projection_player ON player_rest_of_season_projections(player_id);

-- Weekly projections for simulation
CREATE TABLE player_weekly_projections (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    player_id INT REFERENCES mlb_players(player_id),
    league_id UUID,
    week_start DATE,
    week_end DATE,

    exp_games INT,
    exp_starts INT,

    proj_runs NUMERIC,
    proj_hits NUMERIC,
    proj_hr NUMERIC,
    proj_rbi NUMERIC,
    proj_avg NUMERIC,
    proj_sb NUMERIC,
    proj_ops NUMERIC,

    proj_wins NUMERIC,
    proj_strikeouts NUMERIC,
    proj_era NUMERIC,
    proj_whip NUMERIC,
    proj_saves_holds NUMERIC,
    proj_quality_starts NUMERIC
);

-- ============================================================
-- FANTASY DOMAIN
-- ============================================================

CREATE TABLE fantasy_leagues (
    league_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    yahoo_league_id VARCHAR(50) UNIQUE,
    name VARCHAR(255),
    season INT,
    playoff_start_week INT DEFAULT 22,
    playoff_teams INT DEFAULT 6,
    teams_count INT DEFAULT 12,
    weekly_acquisition_limit INT DEFAULT 7
);

CREATE TABLE fantasy_teams (
    team_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    league_id UUID REFERENCES fantasy_leagues(league_id),
    yahoo_team_id VARCHAR(50),
    team_name VARCHAR(255)
);

CREATE INDEX idx_fantasy_teams_league ON fantasy_teams(league_id);

CREATE TABLE fantasy_rosters (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    league_id UUID REFERENCES fantasy_leagues(league_id),
    team_id UUID REFERENCES fantasy_teams(team_id),
    player_id INT REFERENCES mlb_players(player_id),
    position VARCHAR(10),
    is_active BOOLEAN DEFAULT TRUE,
    roster_date DATE
);

CREATE INDEX idx_roster_team_date ON fantasy_rosters(team_id, roster_date);

CREATE TABLE fantasy_matchups (
    matchup_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    league_id UUID REFERENCES fantasy_leagues(league_id),
    week INT,
    team_a UUID REFERENCES fantasy_teams(team_id),
    team_b UUID REFERENCES fantasy_teams(team_id),
    team_a_wins INT,
    team_b_wins INT
);

-- ============================================================
-- WAIVERS / TRANSACTIONS
-- ============================================================

CREATE TABLE fantasy_transactions (
    transaction_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    league_id UUID REFERENCES fantasy_leagues(league_id),
    team_id UUID REFERENCES fantasy_teams(team_id),
    player_id INT REFERENCES mlb_players(player_id),
    transaction_type VARCHAR(20),
    transaction_date TIMESTAMP DEFAULT NOW()
);

CREATE TABLE waiver_priority (
    league_id UUID REFERENCES fantasy_leagues(league_id),
    team_id UUID REFERENCES fantasy_teams(team_id),
    priority_rank INT,
    PRIMARY KEY (league_id, team_id)
);

-- ============================================================
-- DRAFT DOMAIN
-- ============================================================

CREATE TABLE fantasy_draft_results (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    league_id UUID REFERENCES fantasy_leagues(league_id),
    round INT,
    pick INT,
    overall_pick INT,
    team_id UUID REFERENCES fantasy_teams(team_id),
    player_id INT REFERENCES mlb_players(player_id)
);

CREATE TABLE draft_picks_traded (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    league_id UUID REFERENCES fantasy_leagues(league_id),
    original_team_id UUID REFERENCES fantasy_teams(team_id),
    current_owner_team_id UUID REFERENCES fantasy_teams(team_id),
    season INT,
    round INT
);

-- ============================================================
-- KEEPERS
-- ============================================================

CREATE TABLE keeper_assignments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    league_id UUID REFERENCES fantasy_leagues(league_id),
    team_id UUID REFERENCES fantasy_teams(team_id),
    player_id INT REFERENCES mlb_players(player_id),
    keeper_type VARCHAR(20), -- 'pitcher' or 'hitter'
    season INT
);

-- ============================================================
-- SIMULATION SNAPSHOTS
-- ============================================================

CREATE TABLE matchup_simulations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    league_id UUID REFERENCES fantasy_leagues(league_id),
    week INT,
    team_id UUID REFERENCES fantasy_teams(team_id),
    win_probability NUMERIC,
    category_win_probs JSONB,
    created_at TIMESTAMP DEFAULT NOW()
);

-- ============================================================
-- INDEX OPTIMIZATION
-- ============================================================

CREATE INDEX idx_sim_league_week ON matchup_simulations(league_id, week);

-- ============================================================
-- DATA INGESTION
-- ============================================================

CREATE TABLE raw_retrosheet_daily_logs (
    id BIGSERIAL PRIMARY KEY,
    raw_json JSONB,
    season INT
);

CREATE TABLE player_id_map (
    id SERIAL PRIMARY KEY,
    retrosheet_id VARCHAR(20),
    mlb_id VARCHAR(20),
    yahoo_id VARCHAR(50),
    player_id INT REFERENCES mlb_players(player_id)
);

CREATE UNIQUE INDEX idx_player_id_map_retro ON player_id_map(retrosheet_id);
CREATE INDEX idx_player_id_map_mlb ON player_id_map(mlb_id);
CREATE INDEX idx_player_id_map_yahoo ON player_id_map(yahoo_id);

CREATE TABLE ingest_log (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    source VARCHAR(50),
    started_at TIMESTAMP,
    finished_at TIMESTAMP,
    status VARCHAR(20),
    rows_processed INT,
    error TEXT
);
