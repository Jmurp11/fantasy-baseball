# Prompt 03 — NestJS API & Orchestration Backend

## Overview

Create a NestJS application that serves as the central API backend for the Fantasy Baseball Front Office. It acts as the orchestration layer between the Angular frontend, the PostgreSQL database (via Prisma), the Python analytics service (via HTTP), and external APIs (Yahoo Fantasy). It also manages scheduled background jobs via Bull queues backed by Redis.

## Installation

```bash
nest new nest-backend
cd nest-backend
npm install @nestjs/config @nestjs/axios axios
npm install @nestjs/bull bull ioredis
npm install prisma @prisma/client
npm install @nestjs/schedule
```

## Module Structure & File Paths

```
nest-backend/
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   │
│   ├── database/
│   │   ├── database.module.ts
│   │   └── prisma.service.ts
│   │
│   ├── analytics-client/
│   │   ├── analytics-client.module.ts
│   │   └── analytics.service.ts
│   │
│   ├── projections/
│   │   ├── projections.module.ts
│   │   ├── projections.controller.ts
│   │   └── projections.service.ts
│   │
│   ├── simulation/
│   │   ├── simulation.module.ts
│   │   ├── simulation.controller.ts
│   │   └── simulation.service.ts
│   │
│   ├── waivers/
│   │   ├── waivers.module.ts
│   │   ├── waivers.controller.ts
│   │   └── waivers.service.ts
│   │
│   ├── trades/
│   │   ├── trades.module.ts
│   │   ├── trades.controller.ts
│   │   └── trades.service.ts
│   │
│   ├── copilot/
│   │   ├── copilot.module.ts
│   │   ├── copilot.controller.ts
│   │   └── copilot.service.ts
│   │
│   ├── leagues/
│   │   ├── leagues.module.ts
│   │   ├── leagues.controller.ts
│   │   └── leagues.service.ts
│   │
│   ├── rosters/
│   │   ├── rosters.module.ts
│   │   ├── rosters.controller.ts
│   │   └── rosters.service.ts
│   │
│   ├── yahoo/
│   │   ├── yahoo.module.ts
│   │   └── yahoo.service.ts
│   │
│   ├── queue/
│   │   ├── queue.module.ts
│   │   └── daily.processor.ts
│   │
│   └── shared/
│       ├── interfaces/
│       │   ├── player-projection.interface.ts
│       │   ├── simulation-result.interface.ts
│       │   └── trade-evaluation.interface.ts
│       └── dto/
│           ├── pagination.dto.ts
│           └── api-response.dto.ts
│
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── Dockerfile
├── .env
└── package.json
```

## Core Modules

### `app.module.ts`

```typescript
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { BullModule } from '@nestjs/bull';
import { ScheduleModule } from '@nestjs/schedule';
import { DatabaseModule } from './database/database.module';
import { AnalyticsClientModule } from './analytics-client/analytics-client.module';
import { ProjectionsModule } from './projections/projections.module';
import { SimulationModule } from './simulation/simulation.module';
import { WaiversModule } from './waivers/waivers.module';
import { TradesModule } from './trades/trades.module';
import { CopilotModule } from './copilot/copilot.module';
import { LeaguesModule } from './leagues/leagues.module';
import { RostersModule } from './rosters/rosters.module';
import { YahooModule } from './yahoo/yahoo.module';
import { QueueModule } from './queue/queue.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ScheduleModule.forRoot(),
    BullModule.forRoot({
      redis: {
        host: process.env.REDIS_HOST || 'redis',
        port: parseInt(process.env.REDIS_PORT || '6379'),
      },
    }),
    DatabaseModule,
    AnalyticsClientModule,
    ProjectionsModule,
    SimulationModule,
    WaiversModule,
    TradesModule,
    CopilotModule,
    LeaguesModule,
    RostersModule,
    YahooModule,
    QueueModule,
  ],
})
export class AppModule {}
```

### Database Module

Already defined in `01-database.md`. The `PrismaService` extends `PrismaClient` and is exported globally via `DatabaseModule`.

### Analytics Client Module

This module provides the HTTP bridge to the Python analytics service.

```typescript
// analytics-client/analytics-client.module.ts
import { Module, Global } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';

@Global()
@Module({
  providers: [AnalyticsService],
  exports: [AnalyticsService],
})
export class AnalyticsClientModule {}
```

```typescript
// analytics-client/analytics.service.ts
import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class AnalyticsService {
  private baseUrl = process.env.ANALYTICS_BASE_URL || 'http://analytics:8000';

  async rebuildProjections(leagueId: string) {
    const res = await axios.post(`${this.baseUrl}/projections/rebuild`, {
      leagueId,
    });
    return res.data;
  }

  async simulateMatchup(leagueId: string, week: number) {
    const res = await axios.post(`${this.baseUrl}/simulation/run`, {
      leagueId,
      week,
    });
    return res.data;
  }

  async evaluateTrade(payload: {
    leagueId: string;
    teamId: string;
    sendPlayerIds: number[];
    receivePlayerIds: number[];
  }) {
    const res = await axios.post(`${this.baseUrl}/trades/evaluate`, payload);
    return res.data;
  }

  async ingestMlbDaily(date?: string) {
    const res = await axios.post(`${this.baseUrl}/ingest/mlb`, { date });
    return res.data;
  }

  async ingestRetrosheet(directory: string, seasons?: number[]) {
    const res = await axios.post(`${this.baseUrl}/ingest/retrosheet`, {
      directory,
      seasons,
    });
    return res.data;
  }
}
```

## REST Endpoints by Module

### Projections Module

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/projections/:leagueId` | Get all current ROS projections for a league |
| `GET` | `/projections/:leagueId/player/:playerId` | Get projection for a specific player |
| `POST` | `/projections/:leagueId/rebuild` | Trigger a full projection rebuild (calls analytics service) |

```typescript
// projections/projections.controller.ts
@Controller('projections')
export class ProjectionsController {
  constructor(
    private readonly projectionsService: ProjectionsService,
    private readonly analyticsService: AnalyticsService,
  ) {}

  @Get(':leagueId')
  getProjections(@Param('leagueId') leagueId: string) {
    return this.projectionsService.findAllByLeague(leagueId);
  }

  @Get(':leagueId/player/:playerId')
  getPlayerProjection(
    @Param('leagueId') leagueId: string,
    @Param('playerId', ParseIntPipe) playerId: number,
  ) {
    return this.projectionsService.findByPlayer(leagueId, playerId);
  }

  @Post(':leagueId/rebuild')
  rebuildProjections(@Param('leagueId') leagueId: string) {
    return this.analyticsService.rebuildProjections(leagueId);
  }
}
```

### Simulation Module

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/simulation/:leagueId/week/:week` | Get simulation results for a week |
| `POST` | `/simulation/:leagueId/run` | Run simulation for a specific week (calls analytics service) |

```typescript
@Controller('simulation')
export class SimulationController {
  constructor(
    private readonly simulationService: SimulationService,
    private readonly analyticsService: AnalyticsService,
  ) {}

  @Get(':leagueId/week/:week')
  getSimulationResults(
    @Param('leagueId') leagueId: string,
    @Param('week', ParseIntPipe) week: number,
  ) {
    return this.simulationService.findByLeagueWeek(leagueId, week);
  }

  @Post(':leagueId/run')
  runSimulation(
    @Param('leagueId') leagueId: string,
    @Body('week') week: number,
  ) {
    return this.analyticsService.simulateMatchup(leagueId, week);
  }
}
```

### Waivers Module

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/waivers/:leagueId/available` | List available free agents with projections |
| `GET` | `/waivers/:leagueId/priority` | Get waiver priority order |
| `POST` | `/waivers/:leagueId/claim` | Submit a waiver claim |
| `GET` | `/waivers/:leagueId/transactions` | Get transaction history |

### Trades Module

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/trades/:leagueId/evaluate` | Evaluate a proposed trade (calls analytics service) |
| `GET` | `/trades/:leagueId/history` | Get trade history |

```typescript
@Controller('trades')
export class TradesController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Post(':leagueId/evaluate')
  evaluateTrade(
    @Param('leagueId') leagueId: string,
    @Body() body: { teamId: string; sendPlayerIds: number[]; receivePlayerIds: number[] },
  ) {
    return this.analyticsService.evaluateTrade({
      leagueId,
      ...body,
    });
  }
}
```

### Copilot Module (Stub)

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/copilot/:leagueId/ask` | Ask the AI copilot a question about your team |
| `GET` | `/copilot/:leagueId/recommendations` | Get automated recommendations |

**Note:** Implement as a stub for now. The `ask` endpoint should accept `{ question: string }` and return `{ answer: "Copilot is not yet configured. This feature will use an LLM to answer fantasy baseball questions." }`. The `recommendations` endpoint should return an empty array `[]`. The full AI integration will be added in a later phase.

```typescript
@Controller('copilot')
export class CopilotController {
  @Post(':leagueId/ask')
  ask(@Param('leagueId') leagueId: string, @Body('question') question: string) {
    return {
      answer: 'Copilot is not yet configured. This feature will use an LLM to answer fantasy baseball questions.',
    };
  }

  @Get(':leagueId/recommendations')
  getRecommendations(@Param('leagueId') leagueId: string) {
    return [];
  }
}
```

### Leagues Module

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/leagues` | List all leagues |
| `GET` | `/leagues/:leagueId` | Get league details |
| `POST` | `/leagues` | Create/import a league |
| `POST` | `/leagues/:leagueId/sync` | Sync league data from Yahoo |

### Rosters Module

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/rosters/:leagueId/:teamId` | Get current roster for a team |
| `GET` | `/rosters/:leagueId/:teamId/keepers` | Get keeper assignments |
| `POST` | `/rosters/:leagueId/:teamId/keepers` | Set keeper assignments |

## Bull Queue Setup

### Queue Module

```typescript
// queue/queue.module.ts
import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { DailyProcessor } from './daily.processor';
import { AnalyticsClientModule } from '../analytics-client/analytics-client.module';

@Module({
  imports: [
    BullModule.registerQueue(
      { name: 'daily-jobs' },
      { name: 'daily-mlb-update' },
      { name: 'retrosheet-backfill' },
    ),
    AnalyticsClientModule,
  ],
  providers: [DailyProcessor, MlbIngestProcessor, RetrosheetProcessor],
})
export class QueueModule {}
```

### Job Processor

```typescript
// queue/daily.processor.ts
import { Processor, Process } from '@nestjs/bull';
import { Job } from 'bull';
import { AnalyticsService } from '../analytics-client/analytics.service';
import { PrismaService } from '../database/prisma.service';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';

@Processor('daily-jobs')
export class DailyProcessor {
  constructor(
    private readonly analytics: AnalyticsService,
    private readonly prisma: PrismaService,
    @InjectQueue('daily-jobs') private readonly queue: Queue,
    @InjectQueue('daily-mlb-update') private readonly mlbQueue: Queue,
  ) {}

  // Daily 3am flow: ingest yesterday's MLB data → rebuild projections
  @Cron('0 3 * * *')
  async scheduleDailyPipeline() {
    await this.mlbQueue.add('ingest-mlb', {});
  }

  // Enqueue weekly simulation on Sunday at 11pm for all leagues
  @Cron('0 23 * * 0')
  async scheduleWeeklySimulation() {
    const leagues = await this.prisma.fantasyLeague.findMany();
    const week = getCurrentWeek();
    for (const league of leagues) {
      await this.queue.add('simulate', { leagueId: league.leagueId, week });
    }
  }

  @Process('rebuild')
  async handleRebuild(job: Job<{ leagueId: string }>) {
    if (job.data.leagueId === 'all') {
      const leagues = await this.prisma.fantasyLeague.findMany();
      for (const league of leagues) {
        await this.analytics.rebuildProjections(league.leagueId);
      }
    } else {
      await this.analytics.rebuildProjections(job.data.leagueId);
    }
  }

  @Process('simulate')
  async handleSimulation(job: Job<{ leagueId: string; week: number }>) {
    await this.analytics.simulateMatchup(job.data.leagueId, job.data.week);
  }
}

@Processor('daily-mlb-update')
export class MlbIngestProcessor {
  constructor(
    private readonly analytics: AnalyticsService,
    @InjectQueue('daily-jobs') private readonly jobsQueue: Queue,
  ) {}

  @Process('ingest-mlb')
  async handleMlbIngest(job: Job<{ date?: string }>) {
    // Step 1: Ingest yesterday's data from MLB Stats API
    await this.analytics.ingestMlbDaily(job.data.date);

    // Step 2: After ingest completes, enqueue projection rebuild
    await this.jobsQueue.add('rebuild', { leagueId: 'all' });
  }
}

@Processor('retrosheet-backfill')
export class RetrosheetProcessor {
  constructor(private readonly analytics: AnalyticsService) {}

  @Process('backfill')
  async handleRetrosheetBackfill(
    job: Job<{ directory: string; seasons?: number[] }>,
  ) {
    await this.analytics.ingestRetrosheet(job.data.directory, job.data.seasons);
  }
}

function getCurrentWeek(): number {
  // Calculate current fantasy week based on MLB schedule
  const seasonStart = new Date(new Date().getFullYear(), 2, 20); // ~March 20
  const now = new Date();
  return Math.ceil((now.getTime() - seasonStart.getTime()) / (7 * 24 * 60 * 60 * 1000));
}
```

## Yahoo Fantasy API Integration

```typescript
// yahoo/yahoo.module.ts
import { Module } from '@nestjs/common';
import { YahooService } from './yahoo.service';
import { YahooController } from './yahoo.controller';

@Module({
  controllers: [YahooController],
  providers: [YahooService],
  exports: [YahooService],
})
export class YahooModule {}
```

**Yahoo OAuth Controller** — Handles the OAuth2 authorization code flow for Yahoo Fantasy API:

```typescript
// yahoo/yahoo.controller.ts
import { Controller, Get, Query, Res } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Response } from 'express';

@Controller('yahoo')
export class YahooController {
  constructor(private config: ConfigService) {}

  @Get('auth')
  authorize(@Res() res: Response) {
    const clientId = this.config.get('YAHOO_CLIENT_ID');
    const redirectUri = this.config.get('YAHOO_REDIRECT_URI') || 'http://localhost:3000/api/yahoo/callback';
    const authUrl = `https://api.login.yahoo.com/oauth2/request_auth?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code`;
    res.redirect(authUrl);
  }

  @Get('callback')
  async callback(@Query('code') code: string) {
    // TODO: Exchange authorization code for access_token and refresh_token
    // Store tokens securely (e.g., in the database or encrypted session)
    // For now, return the code to confirm the flow works
    return { message: 'OAuth callback received', code };
  }
}
```

```typescript
// yahoo/yahoo.service.ts
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

@Injectable()
export class YahooService {
  private clientId: string;
  private clientSecret: string;
  private baseUrl = 'https://fantasysports.yahooapis.com/fantasy/v2';

  constructor(private config: ConfigService) {
    this.clientId = this.config.get('YAHOO_CLIENT_ID') || '';
    this.clientSecret = this.config.get('YAHOO_CLIENT_SECRET') || '';
  }

  async getLeagueInfo(accessToken: string, leagueKey: string) {
    const res = await axios.get(
      `${this.baseUrl}/league/${leagueKey}?format=json`,
      { headers: { Authorization: `Bearer ${accessToken}` } },
    );
    return res.data;
  }

  async getRoster(accessToken: string, teamKey: string) {
    const res = await axios.get(
      `${this.baseUrl}/team/${teamKey}/roster?format=json`,
      { headers: { Authorization: `Bearer ${accessToken}` } },
    );
    return res.data;
  }

  async getMatchups(accessToken: string, leagueKey: string, week: number) {
    const res = await axios.get(
      `${this.baseUrl}/league/${leagueKey}/scoreboard;week=${week}?format=json`,
      { headers: { Authorization: `Bearer ${accessToken}` } },
    );
    return res.data;
  }

  async getAvailablePlayers(accessToken: string, leagueKey: string) {
    const res = await axios.get(
      `${this.baseUrl}/league/${leagueKey}/players;status=A?format=json`,
      { headers: { Authorization: `Bearer ${accessToken}` } },
    );
    return res.data;
  }
}
```

## Shared TypeScript Interfaces

```typescript
// shared/interfaces/player-projection.interface.ts
export interface PlayerProjection {
  playerId: number;
  firstName: string;
  lastName: string;

  // Batting
  hits: number;
  hr: number;
  rbi: number;
  avg: number;
  sb: number;
  ops: number;

  // Pitching
  wins: number;
  strikeouts: number;
  era: number;
  whip: number;
  savesHolds: number;
  qualityStarts: number;
}

// shared/interfaces/simulation-result.interface.ts
export interface SimulationResult {
  leagueId: string;
  week: number;
  teamId: string;
  winProbability: number;
  categoryWinProbs: Record<string, number>;
}

// shared/interfaces/trade-evaluation.interface.ts
export interface TradeEvaluation {
  recommendation: 'accept' | 'reject' | 'neutral';
  netProjectionImpact: Record<string, number>;
  riskFactors: string[];
}
```

## Dockerfile

Create `nest-backend/Dockerfile`:

```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY prisma ./prisma
RUN npx prisma generate

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["node", "dist/main.js"]
```

## Auth / Middleware Patterns

For the initial build, use a simple middleware pattern:

```typescript
// main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:4200',
  });

  app.useGlobalPipes(new ValidationPipe({ transform: true }));
  app.setGlobalPrefix('api');

  await app.listen(process.env.PORT || 3000);
}
bootstrap();
```

All API routes will be prefixed with `/api` (e.g., `/api/projections/:leagueId`).

## Environment Variables

```
DATABASE_URL=postgresql://postgres:postgres@db:5432/baseball
REDIS_HOST=redis
REDIS_PORT=6379
ANALYTICS_BASE_URL=http://analytics:8000
YAHOO_CLIENT_ID=
YAHOO_CLIENT_SECRET=
YAHOO_REDIRECT_URI=http://localhost:3000/api/yahoo/callback
CORS_ORIGIN=http://localhost:4200
PORT=3000
```

## Cross-Service Dependencies

- **Database**: Accesses PostgreSQL via Prisma. Requires all tables from `01-database.md`.
- **Analytics Service**: Calls 5 HTTP endpoints on the Python service (see `02-analytics-service.md`):
  - `POST http://analytics:8000/projections/rebuild` — body: `{ leagueId }`
  - `POST http://analytics:8000/simulation/run` — body: `{ leagueId, week }`
  - `POST http://analytics:8000/trades/evaluate` — body: `{ leagueId, teamId, sendPlayerIds, receivePlayerIds }`
  - `POST http://analytics:8000/ingest/mlb` — body: `{ date? }` (daily MLB Stats API ingestion)
  - `POST http://analytics:8000/ingest/retrosheet` — body: `{ directory, seasons? }` (historical backfill)
- **Redis**: Required for Bull queue. Runs as a Docker service on port 6379.
- **Yahoo API**: External dependency for syncing league/roster data. Requires OAuth tokens.
- **Angular Frontend**: Consumes the `/api/*` endpoints. CORS is configured for `localhost:4200`.

## Verification Checklist

- [ ] `nest-backend` compiles without errors (`npm run build`)
- [ ] All modules are imported in `AppModule`
- [ ] `PrismaService` connects to the database on startup
- [ ] `AnalyticsService` methods match the Python service endpoints exactly
- [ ] Bull queues are configured with Redis connection (`daily-jobs`, `daily-mlb-update`, `retrosheet-backfill`)
- [ ] Cron jobs are registered: 3am daily ingest+rebuild pipeline, Sunday 11pm simulation
- [ ] Daily 3am pipeline: ingest MLB data → then enqueue projection rebuild (chained, not parallel)
- [ ] `AnalyticsService.ingestMlbDaily()` and `ingestRetrosheet()` call correct analytics endpoints
- [ ] All REST endpoints are accessible under the `/api` prefix
- [ ] `PlayerProjection` interface matches the projection table columns
- [ ] Docker image builds successfully
- [ ] CORS allows Angular dev server origin
