# Fantasy Baseball Front Office — AI Agent Prompts

This folder contains per-service prompt documents that serve as near-complete blueprints for building the Fantasy Baseball Front Office application. Each prompt is written in imperative style so that a Claude Code agent can execute it top-to-bottom.

## Build Order

Services must be built in this order due to dependency chains:

| Step | Prompt | Produces | Depends On |
|------|--------|----------|------------|
| 1 | `01-database.md` | PostgreSQL schema, Prisma client | Nothing |
| 2 | `02-analytics-service.md` | Python FastAPI service (`analytics-service/`) | Database |
| 3 | `03-nestjs-backend.md` | NestJS API server (`nest-backend/`) | Database, Analytics Service |
| 4 | `04-angular-ui.md` | Angular SPA (`web/`) | NestJS Backend (API surface) |
| 5 | `05-infrastructure.md` | Docker Compose, Dockerfiles, env config | All services |

Steps 2 and 3 can be built in parallel if the shared DB schema and analytics API contract are agreed upon first.

## Project Structure (Final)

All services are created at the repository root:

```
fantasy-baseball/              # Repository root
├── docker-compose.yml
├── nest-backend/
│   ├── src/
│   ├── prisma/
│   └── Dockerfile
├── analytics-service/
│   ├── app/
│   ├── requirements.txt
│   └── Dockerfile
├── web/                        # Angular
│   ├── src/app/
│   └── Dockerfile
└── postgres/
    └── init.sql
```

## Pre-requisites

| Tool | Version | Purpose |
|------|---------|---------|
| Node.js | 20+ | NestJS backend, Angular frontend |
| Python | 3.11+ | Analytics service |
| Docker & Docker Compose | Latest | Container orchestration |
| PostgreSQL | 15 | Database (runs in Docker) |
| Redis | 7 | Bull job queue (runs in Docker) |

## Shared Conventions

### Naming
- **Database**: `snake_case` for tables and columns
- **TypeScript**: `camelCase` for variables/properties, `PascalCase` for types/classes
- **Python**: `snake_case` for variables/functions, `PascalCase` for classes
- **API routes**: `kebab-case` (e.g., `/projections/rebuild`, `/trades/evaluate`)

### Environment Variables
All services read from environment variables. In local development, Docker Compose injects them.

| Variable | Used By | Default |
|----------|---------|---------|
| `DATABASE_URL` | NestJS (Prisma), Analytics | `postgresql://postgres:postgres@db:5432/baseball` |
| `REDIS_HOST` | NestJS (Bull) | `redis` |
| `REDIS_PORT` | NestJS (Bull) | `6379` |
| `ANALYTICS_BASE_URL` | NestJS | `http://analytics:8000` |
| `YAHOO_CLIENT_ID` | NestJS | — |
| `YAHOO_CLIENT_SECRET` | NestJS | — |
| `PORT` | Each service | NestJS: `3000`, Analytics: `8000`, Angular: `4200` |

### Error Handling
- All API endpoints return JSON `{ error: string, statusCode: number }` on failure
- Use HTTP status codes consistently: 200 OK, 201 Created, 400 Bad Request, 404 Not Found, 500 Internal Server Error
- Log errors to stdout (Docker captures them)

### Cross-Service Contracts
The NestJS backend communicates with the Python analytics service via HTTP:

| Analytics Endpoint | Called By (NestJS) | Payload |
|---|---|---|
| `POST /projections/rebuild` | `AnalyticsService.rebuildProjections()` | `{ leagueId: string }` |
| `POST /simulation/run` | `AnalyticsService.simulateMatchup()` | `{ leagueId: string, week: number }` |
| `POST /trades/evaluate` | `AnalyticsService.evaluateTrade()` | `{ leagueId, teamId, sendPlayerIds, receivePlayerIds }` |
| `POST /ingest/mlb` | `AnalyticsService.ingestMlbDaily()` | `{ date?: string }` (defaults to yesterday) |
| `POST /ingest/retrosheet` | `AnalyticsService.ingestRetrosheet()` | `{ directory: string, seasons?: number[] }` |

### Data Ingestion Flow

The system uses two ingestion paths that feed the projection engine:

```
Preseason (one-time):
  Retrosheet files → POST /ingest/retrosheet → raw_retrosheet_daily_logs → normalize → mlb_games / batting / pitching

Daily In-Season (cron 3am):
  NestJS enqueues Bull job → POST /ingest/mlb → MLB Stats API → normalize → upsert into mlb_games / batting / pitching → trigger POST /projections/rebuild

Sunday Night (cron 11pm):
  NestJS enqueues Bull job → POST /simulation/run → Monte Carlo → matchup_simulations
```

Player IDs are reconciled via the `player_id_map` table (Retrosheet ID ↔ MLB ID ↔ Yahoo ID ↔ internal `player_id`).
