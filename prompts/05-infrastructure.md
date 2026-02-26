# Prompt 05 — Docker & DevOps Infrastructure

## Overview

Create the Docker Compose configuration and supporting infrastructure to run the entire Fantasy Baseball Front Office stack locally. The stack consists of 5 services: PostgreSQL, Redis, NestJS backend, Python analytics service, and the Angular dev server.

## Docker Compose Configuration

Create `docker-compose.yml` at the project root:

```yaml
services:
  db:
    image: postgres:15
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: baseball
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data
      - ./postgres/init.sql:/docker-entrypoint-initdb.d/init.sql
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 10s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7
    ports:
      - "6379:6379"
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 10s
      timeout: 5s
      retries: 5

  analytics:
    build: ./analytics-service
    ports:
      - "8001:8000"
    environment:
      DATABASE_URL: postgresql://postgres:postgres@db:5432/baseball
    depends_on:
      db:
        condition: service_healthy
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:8000/health"]
      interval: 15s
      timeout: 5s
      retries: 3

  nest:
    build: ./nest-backend
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgresql://postgres:postgres@db:5432/baseball
      REDIS_HOST: redis
      REDIS_PORT: 6379
      ANALYTICS_BASE_URL: http://analytics:8000
      YAHOO_CLIENT_ID: ${YAHOO_CLIENT_ID:-}
      YAHOO_CLIENT_SECRET: ${YAHOO_CLIENT_SECRET:-}
      CORS_ORIGIN: http://localhost:4200
      PORT: 3000
    depends_on:
      db:
        condition: service_healthy
      redis:
        condition: service_healthy
      analytics:
        condition: service_healthy

  web:
    build: ./web
    ports:
      - "4200:4200"
    depends_on:
      - nest

volumes:
  pgdata:
```

## Individual Dockerfiles

### NestJS Backend (`nest-backend/Dockerfile`)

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

### Python Analytics Service (`analytics-service/Dockerfile`)

```dockerfile
FROM python:3.11-slim

WORKDIR /app

# Install curl for healthcheck
RUN apt-get update && apt-get install -y curl && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY ./app ./app

EXPOSE 8000

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

### Angular Frontend (`web/Dockerfile`)

For development:

```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

EXPOSE 4200

CMD ["npx", "ng", "serve", "--host", "0.0.0.0", "--port", "4200"]
```

For production, use a multi-stage build:

```dockerfile
# Build stage
FROM node:20-alpine AS build

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npx ng build --configuration=production

# Serve stage
FROM nginx:alpine
COPY --from=build /app/dist/web/browser /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
```

## Database Initialization

The SQL schema from `01-database.md` is mounted into the PostgreSQL container as an init script:

```yaml
volumes:
  - ./postgres/init.sql:/docker-entrypoint-initdb.d/init.sql
```

This file is only executed on first container creation (when the `pgdata` volume is empty). To re-initialize:

```bash
docker compose down -v   # Removes the pgdata volume
docker compose up -d     # Recreates from scratch
```

## Environment Variable Management

### Development (`.env` file at project root)

Create `.env` at the project root:

```env
# Database
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=baseball

# Yahoo API (optional for initial development)
YAHOO_CLIENT_ID=
YAHOO_CLIENT_SECRET=
```

Docker Compose automatically reads `.env` files in the same directory.

### Service-Specific Env Vars

Each service receives its environment variables via the `environment` key in `docker-compose.yml`. The key mappings:

| Service | Variable | Value |
|---------|----------|-------|
| db | `POSTGRES_USER` | `postgres` |
| db | `POSTGRES_PASSWORD` | `postgres` |
| db | `POSTGRES_DB` | `baseball` |
| analytics | `DATABASE_URL` | `postgresql://postgres:postgres@db:5432/baseball` |
| nest | `DATABASE_URL` | `postgresql://postgres:postgres@db:5432/baseball` |
| nest | `REDIS_HOST` | `redis` |
| nest | `REDIS_PORT` | `6379` |
| nest | `ANALYTICS_BASE_URL` | `http://analytics:8000` |
| nest | `CORS_ORIGIN` | `http://localhost:4200` |

## Volume Configuration

| Volume | Type | Purpose |
|--------|------|---------|
| `pgdata` | Named volume | Persist PostgreSQL data across container restarts |
| `./postgres/init.sql` | Bind mount | Initialize database schema on first run |

## Health Checks & Service Dependencies

The dependency chain ensures services start in the correct order:

```
db (postgres) ──→ analytics (python) ──→ nest (nodejs) ──→ web (angular)
       └──────→ redis ──────────────────────┘
```

Health checks:
- **PostgreSQL**: `pg_isready -U postgres` every 10s, 5 retries
- **Redis**: `redis-cli ping` every 10s, 5 retries
- **Analytics**: `curl http://localhost:8000/health` every 15s, 3 retries
- **NestJS**: Starts after db, redis, and analytics are healthy

## Local Development Workflow

### Full Stack (Docker)

```bash
# Start everything
docker compose up -d

# Watch logs
docker compose logs -f

# Watch a specific service
docker compose logs -f nest

# Rebuild after code changes
docker compose up -d --build nest      # Rebuild just NestJS
docker compose up -d --build analytics # Rebuild just analytics

# Restart a single service
docker compose restart nest

# Stop everything
docker compose down

# Stop and wipe database
docker compose down -v
```

### Hybrid Development (Recommended)

Run the database and Redis in Docker, but run the app services natively for faster iteration:

```bash
# Start only infrastructure
docker compose up -d db redis

# Run analytics service natively
cd analytics-service
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/baseball \
  uvicorn app.main:app --reload --port 8000

# Run NestJS natively (in another terminal)
cd nest-backend
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/baseball \
REDIS_HOST=localhost \
ANALYTICS_BASE_URL=http://localhost:8000 \
  npm run start:dev

# Run Angular natively (in another terminal)
cd web
ng serve
```

### Database Operations

```bash
# Connect to PostgreSQL
docker compose exec db psql -U postgres -d baseball

# Run Prisma migrations
cd nest-backend
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/baseball \
  npx prisma migrate dev

# Seed the database
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/baseball \
  npx prisma db seed

# Open Prisma Studio (visual database browser)
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/baseball \
  npx prisma studio
```

## Verification Checklist

- [ ] `docker compose up -d` starts all 5 services without errors
- [ ] PostgreSQL is accessible on `localhost:5432`
- [ ] Redis is accessible on `localhost:6379`
- [ ] Analytics service responds at `http://localhost:8001/health`
- [ ] NestJS responds at `http://localhost:3000/api`
- [ ] Angular dev server loads at `http://localhost:4200`
- [ ] Database schema is auto-initialized from `init.sql`
- [ ] NestJS can reach analytics via `http://analytics:8000` inside the Docker network
- [ ] NestJS can connect to PostgreSQL via `db:5432` inside the Docker network
- [ ] NestJS can connect to Redis via `redis:6379` inside the Docker network
- [ ] `docker compose down -v && docker compose up -d` produces a clean restart
- [ ] Health checks pass for db, redis, and analytics before dependent services start
