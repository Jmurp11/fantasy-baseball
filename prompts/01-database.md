# Prompt 01 — PostgreSQL Schema & Prisma Setup

## Overview

Create the PostgreSQL database schema for the Fantasy Baseball Front Office application. This database stores MLB historical stats, player projections, fantasy league data, simulation results, and data ingestion artifacts (raw Retrosheet logs, player ID mappings, ingest audit logs). After creating the raw SQL, generate a Prisma schema so the NestJS backend can interact with it via Prisma Client.

## Step 1: Create the SQL Schema

Create the file `postgres/init.sql` with the following complete schema. This file will be mounted into the PostgreSQL Docker container to initialize the database on first run.

```sql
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
```

## Step 2: Generate the Prisma Schema

Inside `nest-backend/`, initialize Prisma and generate a schema that maps to the SQL above.

```bash
cd nest-backend
npx prisma init --datasource-provider postgresql
```

Create `nest-backend/prisma/schema.prisma`:

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model MlbTeam {
  teamId       Int      @id @default(autoincrement()) @map("team_id")
  retrosheetId String?  @unique @map("retrosheet_id") @db.VarChar(10)
  name         String?  @db.VarChar(100)
  league       String?  @db.VarChar(10)
  division     String?  @db.VarChar(20)

  homeGames    MlbGame[]  @relation("HomeTeam")
  awayGames    MlbGame[]  @relation("AwayTeam")
  battingStats MlbBattingGameStat[]
  pitchingStats MlbPitchingGameStat[]

  @@map("mlb_teams")
}

model MlbPlayer {
  playerId     Int       @id @default(autoincrement()) @map("player_id")
  retrosheetId String?   @unique @map("retrosheet_id") @db.VarChar(20)
  mlbId        String?   @map("mlb_id") @db.VarChar(20)
  firstName    String?   @map("first_name") @db.VarChar(100)
  lastName     String?   @map("last_name") @db.VarChar(100)
  bats         String?   @db.Char(1)
  throws       String?   @db.Char(1)
  birthDate    DateTime? @map("birth_date") @db.Date
  debutDate    DateTime? @map("debut_date") @db.Date

  battingStats      MlbBattingGameStat[]
  pitchingStats     MlbPitchingGameStat[]
  rosProjections    PlayerRestOfSeasonProjection[]
  weeklyProjections PlayerWeeklyProjection[]
  fantasyRosters    FantasyRoster[]
  transactions      FantasyTransaction[]
  draftResults      FantasyDraftResult[]
  keeperAssignments KeeperAssignment[]
  playerIdMaps      PlayerIdMap[]

  @@map("mlb_players")
}

model MlbGame {
  gameId           BigInt    @id @default(autoincrement()) @map("game_id")
  retrosheetGameId String?   @unique @map("retrosheet_game_id") @db.VarChar(20)
  gameDate         DateTime  @map("game_date") @db.Date
  season           Int
  parkId           String?   @map("park_id") @db.VarChar(20)
  homeTeamId       Int?      @map("home_team_id")
  awayTeamId       Int?      @map("away_team_id")
  attendance       Int?
  dayNight         String?   @map("day_night") @db.VarChar(5)
  temperature      Int?
  windSpeed        Int?      @map("wind_speed")
  windDirection    String?   @map("wind_direction") @db.VarChar(20)
  weather          String?   @db.VarChar(50)

  homeTeam     MlbTeam?  @relation("HomeTeam", fields: [homeTeamId], references: [teamId])
  awayTeam     MlbTeam?  @relation("AwayTeam", fields: [awayTeamId], references: [teamId])
  battingStats MlbBattingGameStat[]
  pitchingStats MlbPitchingGameStat[]

  @@map("mlb_games")
}

model MlbBattingGameStat {
  id              BigInt  @id @default(autoincrement())
  gameId          BigInt? @map("game_id")
  playerId        Int?    @map("player_id")
  teamId          Int?    @map("team_id")
  lineupPosition  Int?    @map("lineup_position")
  plateAppearances Int?   @map("plate_appearances")
  atBats          Int?    @map("at_bats")
  runs            Int?
  hits            Int?
  singles         Int?
  doubles         Int?
  triples         Int?
  homeRuns        Int?    @map("home_runs")
  totalBases      Int?    @map("total_bases")
  rbi             Int?
  walks           Int?
  hbp             Int?
  strikeouts      Int?
  stolenBases     Int?    @map("stolen_bases")
  caughtStealing  Int?    @map("caught_stealing")
  gidp            Int?

  game   MlbGame?  @relation(fields: [gameId], references: [gameId])
  player MlbPlayer? @relation(fields: [playerId], references: [playerId])
  team   MlbTeam?  @relation(fields: [teamId], references: [teamId])

  @@unique([playerId, gameId])
  @@map("mlb_batting_game_stats")
}

model MlbPitchingGameStat {
  id              BigInt   @id @default(autoincrement())
  gameId          BigInt?  @map("game_id")
  playerId        Int?     @map("player_id")
  teamId          Int?     @map("team_id")
  inningsPitched  Decimal? @map("innings_pitched") @db.Decimal(4, 1)
  hitsAllowed     Int?     @map("hits_allowed")
  earnedRuns      Int?     @map("earned_runs")
  walks           Int?
  strikeouts      Int?
  homeRunsAllowed Int?     @map("home_runs_allowed")
  battersFaced    Int?     @map("batters_faced")
  pitches         Int?
  strikes         Int?
  holds           Int?     @default(0)
  saves           Int?     @default(0)
  winFlag         Boolean? @default(false) @map("win_flag")
  qualityStartFlag Boolean? @default(false) @map("quality_start_flag")

  game   MlbGame?  @relation(fields: [gameId], references: [gameId])
  player MlbPlayer? @relation(fields: [playerId], references: [playerId])
  team   MlbTeam?  @relation(fields: [teamId], references: [teamId])

  @@unique([playerId, gameId])
  @@map("mlb_pitching_game_stats")
}

model PlayerRestOfSeasonProjection {
  projectionId  String   @id @default(uuid()) @map("projection_id") @db.Uuid
  playerId      Int?     @map("player_id")
  season        Int?
  createdAt     DateTime? @default(now()) @map("created_at")

  projRuns          Decimal? @map("proj_runs")
  projHits          Decimal? @map("proj_hits")
  projHr            Decimal? @map("proj_hr")
  projRbi           Decimal? @map("proj_rbi")
  projAvg           Decimal? @map("proj_avg")
  projSb            Decimal? @map("proj_sb")
  projOps           Decimal? @map("proj_ops")
  projWins          Decimal? @map("proj_wins")
  projStrikeouts    Decimal? @map("proj_strikeouts")
  projEra           Decimal? @map("proj_era")
  projWhip          Decimal? @map("proj_whip")
  projSavesHolds    Decimal? @map("proj_saves_holds")
  projQualityStarts Decimal? @map("proj_quality_starts")

  player MlbPlayer? @relation(fields: [playerId], references: [playerId])

  @@map("player_rest_of_season_projections")
}

model PlayerWeeklyProjection {
  id        String    @id @default(uuid()) @db.Uuid
  playerId  Int?      @map("player_id")
  leagueId  String?   @map("league_id") @db.Uuid
  weekStart DateTime? @map("week_start") @db.Date
  weekEnd   DateTime? @map("week_end") @db.Date

  expGames  Int? @map("exp_games")
  expStarts Int? @map("exp_starts")

  projRuns          Decimal? @map("proj_runs")
  projHits          Decimal? @map("proj_hits")
  projHr            Decimal? @map("proj_hr")
  projRbi           Decimal? @map("proj_rbi")
  projAvg           Decimal? @map("proj_avg")
  projSb            Decimal? @map("proj_sb")
  projOps           Decimal? @map("proj_ops")
  projWins          Decimal? @map("proj_wins")
  projStrikeouts    Decimal? @map("proj_strikeouts")
  projEra           Decimal? @map("proj_era")
  projWhip          Decimal? @map("proj_whip")
  projSavesHolds    Decimal? @map("proj_saves_holds")
  projQualityStarts Decimal? @map("proj_quality_starts")

  player MlbPlayer? @relation(fields: [playerId], references: [playerId])

  @@map("player_weekly_projections")
}

model FantasyLeague {
  leagueId             String  @id @default(uuid()) @map("league_id") @db.Uuid
  yahooLeagueId        String? @unique @map("yahoo_league_id") @db.VarChar(50)
  name                 String? @db.VarChar(255)
  season               Int?
  playoffStartWeek     Int?    @default(22) @map("playoff_start_week")
  playoffTeams         Int?    @default(6) @map("playoff_teams")
  teamsCount           Int?    @default(12) @map("teams_count")
  weeklyAcquisitionLimit Int?  @default(7) @map("weekly_acquisition_limit")

  teams        FantasyTeam[]
  rosters      FantasyRoster[]
  matchups     FantasyMatchup[]
  transactions FantasyTransaction[]
  draftResults FantasyDraftResult[]
  draftPicksTraded DraftPickTraded[]
  keeperAssignments KeeperAssignment[]
  simulations  MatchupSimulation[]

  @@map("fantasy_leagues")
}

model FantasyTeam {
  teamId      String  @id @default(uuid()) @map("team_id") @db.Uuid
  leagueId    String? @map("league_id") @db.Uuid
  yahooTeamId String? @map("yahoo_team_id") @db.VarChar(50)
  teamName    String? @map("team_name") @db.VarChar(255)

  league       FantasyLeague? @relation(fields: [leagueId], references: [leagueId])
  rosters      FantasyRoster[]
  matchupsA    FantasyMatchup[] @relation("TeamA")
  matchupsB    FantasyMatchup[] @relation("TeamB")
  transactions FantasyTransaction[]
  draftResults FantasyDraftResult[]
  waiverPriority WaiverPriority?
  originalPicks  DraftPickTraded[] @relation("OriginalTeam")
  currentPicks   DraftPickTraded[] @relation("CurrentOwner")
  keeperAssignments KeeperAssignment[]
  simulations  MatchupSimulation[]

  @@map("fantasy_teams")
}

model FantasyRoster {
  id         String    @id @default(uuid()) @db.Uuid
  leagueId   String?   @map("league_id") @db.Uuid
  teamId     String?   @map("team_id") @db.Uuid
  playerId   Int?      @map("player_id")
  position   String?   @db.VarChar(10)
  isActive   Boolean?  @default(true) @map("is_active")
  rosterDate DateTime? @map("roster_date") @db.Date

  league FantasyLeague? @relation(fields: [leagueId], references: [leagueId])
  team   FantasyTeam?   @relation(fields: [teamId], references: [teamId])
  player MlbPlayer?     @relation(fields: [playerId], references: [playerId])

  @@map("fantasy_rosters")
}

model FantasyMatchup {
  matchupId String  @id @default(uuid()) @map("matchup_id") @db.Uuid
  leagueId  String? @map("league_id") @db.Uuid
  week      Int?
  teamA     String? @map("team_a") @db.Uuid
  teamB     String? @map("team_b") @db.Uuid
  teamAWins Int?    @map("team_a_wins")
  teamBWins Int?    @map("team_b_wins")

  league FantasyLeague? @relation(fields: [leagueId], references: [leagueId])
  teamARef FantasyTeam? @relation("TeamA", fields: [teamA], references: [teamId])
  teamBRef FantasyTeam? @relation("TeamB", fields: [teamB], references: [teamId])

  @@map("fantasy_matchups")
}

model FantasyTransaction {
  transactionId   String    @id @default(uuid()) @map("transaction_id") @db.Uuid
  leagueId        String?   @map("league_id") @db.Uuid
  teamId          String?   @map("team_id") @db.Uuid
  playerId        Int?      @map("player_id")
  transactionType String?   @map("transaction_type") @db.VarChar(20)
  transactionDate DateTime? @default(now()) @map("transaction_date")

  league FantasyLeague? @relation(fields: [leagueId], references: [leagueId])
  team   FantasyTeam?   @relation(fields: [teamId], references: [teamId])
  player MlbPlayer?     @relation(fields: [playerId], references: [playerId])

  @@map("fantasy_transactions")
}

model WaiverPriority {
  leagueId     String @map("league_id") @db.Uuid
  teamId       String @unique @map("team_id") @db.Uuid
  priorityRank Int?   @map("priority_rank")

  team FantasyTeam @relation(fields: [teamId], references: [teamId])

  @@id([leagueId, teamId])
  @@map("waiver_priority")
}

model FantasyDraftResult {
  id          String @id @default(uuid()) @db.Uuid
  leagueId    String? @map("league_id") @db.Uuid
  round       Int?
  pick        Int?
  overallPick Int?   @map("overall_pick")
  teamId      String? @map("team_id") @db.Uuid
  playerId    Int?    @map("player_id")

  league FantasyLeague? @relation(fields: [leagueId], references: [leagueId])
  team   FantasyTeam?   @relation(fields: [teamId], references: [teamId])
  player MlbPlayer?     @relation(fields: [playerId], references: [playerId])

  @@map("fantasy_draft_results")
}

model DraftPickTraded {
  id                 String @id @default(uuid()) @db.Uuid
  leagueId           String? @map("league_id") @db.Uuid
  originalTeamId     String? @map("original_team_id") @db.Uuid
  currentOwnerTeamId String? @map("current_owner_team_id") @db.Uuid
  season             Int?
  round              Int?

  league       FantasyLeague? @relation(fields: [leagueId], references: [leagueId])
  originalTeam FantasyTeam?   @relation("OriginalTeam", fields: [originalTeamId], references: [teamId])
  currentOwner FantasyTeam?   @relation("CurrentOwner", fields: [currentOwnerTeamId], references: [teamId])

  @@map("draft_picks_traded")
}

model KeeperAssignment {
  id         String  @id @default(uuid()) @db.Uuid
  leagueId   String? @map("league_id") @db.Uuid
  teamId     String? @map("team_id") @db.Uuid
  playerId   Int?    @map("player_id")
  keeperType String? @map("keeper_type") @db.VarChar(20)
  season     Int?

  league FantasyLeague? @relation(fields: [leagueId], references: [leagueId])
  team   FantasyTeam?   @relation(fields: [teamId], references: [teamId])
  player MlbPlayer?     @relation(fields: [playerId], references: [playerId])

  @@map("keeper_assignments")
}

model MatchupSimulation {
  id              String   @id @default(uuid()) @db.Uuid
  leagueId        String?  @map("league_id") @db.Uuid
  week            Int?
  teamId          String?  @map("team_id") @db.Uuid
  winProbability  Decimal? @map("win_probability")
  categoryWinProbs Json?   @map("category_win_probs") @db.JsonB
  createdAt       DateTime? @default(now()) @map("created_at")

  league FantasyLeague? @relation(fields: [leagueId], references: [leagueId])
  team   FantasyTeam?   @relation(fields: [teamId], references: [teamId])

  @@map("matchup_simulations")
}

// ---- Data Ingestion Tables ----

model RawRetrosheetDailyLog {
  id      BigInt @id @default(autoincrement())
  rawJson Json?  @map("raw_json") @db.JsonB
  season  Int?

  @@map("raw_retrosheet_daily_logs")
}

model PlayerIdMap {
  id           Int     @id @default(autoincrement())
  retrosheetId String? @map("retrosheet_id") @db.VarChar(20)
  mlbId        String? @map("mlb_id") @db.VarChar(20)
  yahooId      String? @map("yahoo_id") @db.VarChar(50)
  playerId     Int?    @map("player_id")

  player MlbPlayer? @relation(fields: [playerId], references: [playerId])

  @@map("player_id_map")
}

model IngestLog {
  id            String    @id @default(uuid()) @db.Uuid
  source        String?   @db.VarChar(50)
  startedAt     DateTime? @map("started_at")
  finishedAt    DateTime? @map("finished_at")
  status        String?   @db.VarChar(20)
  rowsProcessed Int?      @map("rows_processed")
  error         String?

  @@map("ingest_log")
}
```

## Step 3: Create Prisma Service

Create `nest-backend/src/database/prisma.service.ts`:

```typescript
import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
```

Create `nest-backend/src/database/database.module.ts`:

```typescript
import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class DatabaseModule {}
```

## Step 4: Seed Data Strategy

Create `nest-backend/prisma/seed.ts` to populate initial data:

1. **MLB Teams** — Insert all 30 MLB teams with retrosheet IDs, league (AL/NL), and division
2. **Sample Players** — Insert ~50 sample players (mix of hitters and pitchers) with realistic retrosheet IDs and biographical data
3. **Sample League** — Create one fantasy league with 12 teams for development testing

Run the seed with:
```bash
npx prisma db seed
```

Add to `nest-backend/package.json`:
```json
{
  "prisma": {
    "seed": "ts-node prisma/seed.ts"
  }
}
```

## Step 5: Migration Workflow

```bash
# After any schema change:
npx prisma migrate dev --name <description>

# In production / Docker:
npx prisma migrate deploy

# Generate client after schema changes:
npx prisma generate
```

## Step 6: Environment Configuration

Create `nest-backend/.env`:
```
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/baseball"
```

When running inside Docker, the URL becomes:
```
DATABASE_URL="postgresql://postgres:postgres@db:5432/baseball"
```

## Verification Checklist

- [ ] `postgres/init.sql` creates all 19 tables (16 original + 3 ingestion) with correct types, constraints, and indexes (including UNIQUE on (player_id, game_id) for batting/pitching stats)
- [ ] Prisma schema compiles without errors (`npx prisma validate`)
- [ ] Prisma Client generates successfully (`npx prisma generate`)
- [ ] All table names use `@@map` to match the SQL snake_case convention
- [ ] All column names use `@map` to match the SQL snake_case convention
- [ ] Foreign key relations are correctly defined in both directions
- [ ] UUID primary keys use `uuid_generate_v4()` in SQL and `@default(uuid())` in Prisma
- [ ] Seed script runs without errors
