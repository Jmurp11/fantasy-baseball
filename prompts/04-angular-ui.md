# Prompt 04 — Angular Frontend

## Overview

Create an Angular single-page application that provides the user interface for the Fantasy Baseball Front Office. The app connects to the NestJS backend API (`/api/*`) and provides 6 main feature areas: Dashboard, Draft Assistant, Matchup Analysis, Waiver Center, Trade Lab, and Keeper Planner.

## Installation

```bash
ng new web --routing --style=scss
cd web
ng add @angular/material
npm install chart.js ng2-charts
```

## Module & Component Structure

```
web/
├── src/
│   ├── app/
│   │   ├── app.module.ts
│   │   ├── app-routing.module.ts
│   │   ├── app.component.ts
│   │   ├── app.component.html
│   │   │
│   │   ├── core/
│   │   │   ├── core.module.ts
│   │   │   ├── services/
│   │   │   │   ├── api.service.ts              # HTTP client wrapper
│   │   │   │   ├── auth.service.ts             # Yahoo OAuth state
│   │   │   │   ├── league.service.ts           # Active league context
│   │   │   │   └── notification.service.ts     # Toast/snackbar
│   │   │   ├── interceptors/
│   │   │   │   └── auth.interceptor.ts         # Attach auth headers
│   │   │   ├── guards/
│   │   │   │   └── auth.guard.ts
│   │   │   └── models/
│   │   │       ├── player-projection.model.ts
│   │   │       ├── simulation-result.model.ts
│   │   │       ├── trade-evaluation.model.ts
│   │   │       ├── league.model.ts
│   │   │       ├── team.model.ts
│   │   │       └── roster.model.ts
│   │   │
│   │   ├── shared/
│   │   │   ├── shared.module.ts
│   │   │   ├── components/
│   │   │   │   ├── player-card/
│   │   │   │   │   ├── player-card.component.ts
│   │   │   │   │   └── player-card.component.html
│   │   │   │   ├── stat-table/
│   │   │   │   │   ├── stat-table.component.ts
│   │   │   │   │   └── stat-table.component.html
│   │   │   │   ├── category-bar/
│   │   │   │   │   ├── category-bar.component.ts
│   │   │   │   │   └── category-bar.component.html
│   │   │   │   └── nav-shell/
│   │   │   │       ├── nav-shell.component.ts
│   │   │   │       └── nav-shell.component.html
│   │   │   └── pipes/
│   │   │       ├── stat-format.pipe.ts
│   │   │       └── probability.pipe.ts
│   │   │
│   │   ├── features/
│   │   │   ├── dashboard/
│   │   │   │   ├── dashboard.module.ts
│   │   │   │   ├── dashboard-routing.module.ts
│   │   │   │   ├── dashboard-page/
│   │   │   │   │   ├── dashboard-page.component.ts    # Smart component
│   │   │   │   │   └── dashboard-page.component.html
│   │   │   │   ├── standings-widget/
│   │   │   │   │   └── standings-widget.component.ts  # Dumb component
│   │   │   │   ├── matchup-preview/
│   │   │   │   │   └── matchup-preview.component.ts
│   │   │   │   └── projection-summary/
│   │   │   │       └── projection-summary.component.ts
│   │   │   │
│   │   │   ├── draft-assistant/
│   │   │   │   ├── draft-assistant.module.ts
│   │   │   │   ├── draft-assistant-routing.module.ts
│   │   │   │   ├── draft-page/
│   │   │   │   │   ├── draft-page.component.ts
│   │   │   │   │   └── draft-page.component.html
│   │   │   │   ├── draft-board/
│   │   │   │   │   └── draft-board.component.ts
│   │   │   │   └── player-rankings/
│   │   │   │       └── player-rankings.component.ts
│   │   │   │
│   │   │   ├── matchup-analysis/
│   │   │   │   ├── matchup-analysis.module.ts
│   │   │   │   ├── matchup-analysis-routing.module.ts
│   │   │   │   ├── matchup-page/
│   │   │   │   │   ├── matchup-page.component.ts
│   │   │   │   │   └── matchup-page.component.html
│   │   │   │   ├── category-breakdown/
│   │   │   │   │   └── category-breakdown.component.ts
│   │   │   │   └── simulation-chart/
│   │   │   │       └── simulation-chart.component.ts
│   │   │   │
│   │   │   ├── waiver-center/
│   │   │   │   ├── waiver-center.module.ts
│   │   │   │   ├── waiver-center-routing.module.ts
│   │   │   │   ├── waiver-page/
│   │   │   │   │   ├── waiver-page.component.ts
│   │   │   │   │   └── waiver-page.component.html
│   │   │   │   ├── free-agent-list/
│   │   │   │   │   └── free-agent-list.component.ts
│   │   │   │   └── claim-dialog/
│   │   │   │       └── claim-dialog.component.ts
│   │   │   │
│   │   │   ├── trade-lab/
│   │   │   │   ├── trade-lab.module.ts
│   │   │   │   ├── trade-lab-routing.module.ts
│   │   │   │   ├── trade-page/
│   │   │   │   │   ├── trade-page.component.ts
│   │   │   │   │   └── trade-page.component.html
│   │   │   │   ├── trade-builder/
│   │   │   │   │   └── trade-builder.component.ts
│   │   │   │   └── trade-result/
│   │   │   │       └── trade-result.component.ts
│   │   │   │
│   │   │   └── keeper-planner/
│   │   │       ├── keeper-planner.module.ts
│   │   │       ├── keeper-planner-routing.module.ts
│   │   │       ├── keeper-page/
│   │   │       │   ├── keeper-page.component.ts
│   │   │       │   └── keeper-page.component.html
│   │   │       └── keeper-grid/
│   │   │           └── keeper-grid.component.ts
│   │   │
│   │   └── layout/
│   │       ├── header/
│   │       │   └── header.component.ts
│   │       └── sidebar/
│   │           └── sidebar.component.ts
│   │
│   ├── environments/
│   │   ├── environment.ts
│   │   └── environment.prod.ts
│   └── styles.scss
```

## Routing Configuration

```typescript
// app-routing.module.ts
const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'dashboard',
    loadChildren: () =>
      import('./features/dashboard/dashboard.module').then(m => m.DashboardModule),
  },
  {
    path: 'draft',
    loadChildren: () =>
      import('./features/draft-assistant/draft-assistant.module').then(m => m.DraftAssistantModule),
  },
  {
    path: 'matchup',
    loadChildren: () =>
      import('./features/matchup-analysis/matchup-analysis.module').then(m => m.MatchupAnalysisModule),
  },
  {
    path: 'waivers',
    loadChildren: () =>
      import('./features/waiver-center/waiver-center.module').then(m => m.WaiverCenterModule),
  },
  {
    path: 'trades',
    loadChildren: () =>
      import('./features/trade-lab/trade-lab.module').then(m => m.TradeLabModule),
  },
  {
    path: 'keepers',
    loadChildren: () =>
      import('./features/keeper-planner/keeper-planner.module').then(m => m.KeeperPlannerModule),
  },
];
```

## Core Services

### API Service

```typescript
// core/services/api.service.ts
@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = environment.apiUrl; // 'http://localhost:3000/api'

  constructor(private http: HttpClient) {}

  // Projections
  getProjections(leagueId: string): Observable<PlayerProjection[]> {
    return this.http.get<PlayerProjection[]>(`${this.baseUrl}/projections/${leagueId}`);
  }

  getPlayerProjection(leagueId: string, playerId: number): Observable<PlayerProjection> {
    return this.http.get<PlayerProjection>(`${this.baseUrl}/projections/${leagueId}/player/${playerId}`);
  }

  rebuildProjections(leagueId: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/projections/${leagueId}/rebuild`, {});
  }

  // Simulation
  getSimulationResults(leagueId: string, week: number): Observable<SimulationResult> {
    return this.http.get<SimulationResult>(`${this.baseUrl}/simulation/${leagueId}/week/${week}`);
  }

  runSimulation(leagueId: string, week: number): Observable<any> {
    return this.http.post(`${this.baseUrl}/simulation/${leagueId}/run`, { week });
  }

  // Waivers
  getAvailablePlayers(leagueId: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/waivers/${leagueId}/available`);
  }

  submitWaiverClaim(leagueId: string, claim: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/waivers/${leagueId}/claim`, claim);
  }

  // Trades
  evaluateTrade(leagueId: string, trade: any): Observable<TradeEvaluation> {
    return this.http.post<TradeEvaluation>(`${this.baseUrl}/trades/${leagueId}/evaluate`, trade);
  }

  // Leagues
  getLeagues(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/leagues`);
  }

  getLeague(leagueId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/leagues/${leagueId}`);
  }

  // Rosters
  getRoster(leagueId: string, teamId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/rosters/${leagueId}/${teamId}`);
  }

  getKeepers(leagueId: string, teamId: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/rosters/${leagueId}/${teamId}/keepers`);
  }

  setKeepers(leagueId: string, teamId: string, keepers: any[]): Observable<any> {
    return this.http.post(`${this.baseUrl}/rosters/${leagueId}/${teamId}/keepers`, keepers);
  }

  // Copilot
  askCopilot(leagueId: string, question: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/copilot/${leagueId}/ask`, { question });
  }
}
```

### League Service

```typescript
// core/services/league.service.ts
@Injectable({ providedIn: 'root' })
export class LeagueService {
  private activeLeagueId$ = new BehaviorSubject<string | null>(null);

  get leagueId$(): Observable<string | null> {
    return this.activeLeagueId$.asObservable();
  }

  setActiveLeague(leagueId: string) {
    this.activeLeagueId$.next(leagueId);
    localStorage.setItem('activeLeagueId', leagueId);
  }

  getActiveLeagueId(): string | null {
    return this.activeLeagueId$.value || localStorage.getItem('activeLeagueId');
  }
}
```

## Component Patterns (Smart / Dumb)

Follow the smart/dumb (container/presentational) component pattern:

**Smart components** (page-level):
- Inject services, make API calls, manage state
- Pass data down to dumb components via `@Input()`
- Handle events from dumb components via `@Output()`
- Located in `*-page/` directories

**Dumb components** (widgets/presentational):
- Receive data via `@Input()`, emit events via `@Output()`
- No service injection, no side effects
- Reusable across features
- Located in feature-specific directories or `shared/components/`

Example:

```typescript
// Smart: matchup-page.component.ts
@Component({ ... })
export class MatchupPageComponent implements OnInit {
  simulationResult$: Observable<SimulationResult>;

  constructor(
    private api: ApiService,
    private league: LeagueService,
  ) {}

  ngOnInit() {
    const leagueId = this.league.getActiveLeagueId();
    this.simulationResult$ = this.api.getSimulationResults(leagueId, this.currentWeek);
  }

  onRunSimulation(week: number) {
    this.api.runSimulation(this.league.getActiveLeagueId(), week).subscribe();
  }
}

// Dumb: category-breakdown.component.ts
@Component({ ... })
export class CategoryBreakdownComponent {
  @Input() categoryWinProbs: Record<string, number>;
}
```

## State Management

Use a lightweight approach with RxJS `BehaviorSubject` services — no NgRx needed for this scale:

- `LeagueService` holds the active league context
- `ApiService` methods return `Observable`s consumed by smart components
- Components use `async` pipe in templates for automatic subscription management
- Cache frequently accessed data (projections, roster) in services with `shareReplay(1)`

## Key UI Flows & Data Requirements

### 1. Dashboard (`/dashboard`)

**Purpose**: Overview of your fantasy team's current status.

**Data needed**:
- Current league standings → `GET /api/leagues/:leagueId`
- This week's matchup preview → `GET /api/simulation/:leagueId/week/:week`
- Top projected players on your roster → `GET /api/projections/:leagueId`

**UI elements**:
- Standings table widget
- Matchup preview card (your team vs opponent, win probability)
- Top player projection summary

### 2. Draft Assistant (`/draft`)

**Purpose**: Real-time draft companion with player rankings and projections.

**Data needed**:
- All player projections ranked → `GET /api/projections/:leagueId`
- Draft results so far → `GET /api/leagues/:leagueId` (includes draft data)

**UI elements**:
- Draft board grid (rounds x teams)
- Player rankings list sorted by projected value
- Search/filter by position, name
- Pick recommendation based on positional need + projections

### 3. Matchup Analysis (`/matchup`)

**Purpose**: Deep dive into your current weekly matchup with Monte Carlo simulation results.

**Data needed**:
- Simulation results by category → `GET /api/simulation/:leagueId/week/:week`
- Player-level projections for both teams → `GET /api/projections/:leagueId`
- Roster for both teams → `GET /api/rosters/:leagueId/:teamId`

**UI elements**:
- Category-by-category win probability bars (horizontal bar chart)
- Overall win probability gauge
- Player-level stat table comparing your team vs opponent
- "Run Simulation" button → `POST /api/simulation/:leagueId/run`

### 4. Waiver Center (`/waivers`)

**Purpose**: Find and claim the best available free agents.

**Data needed**:
- Available free agents with projections → `GET /api/waivers/:leagueId/available`
- Your current roster → `GET /api/rosters/:leagueId/:teamId`
- Waiver priority → `GET /api/waivers/:leagueId/priority`

**UI elements**:
- Free agent table with sortable stat columns
- Filter by position (C, 1B, 2B, SS, 3B, OF, SP, RP)
- "Claim" button opens dialog to select drop player → `POST /api/waivers/:leagueId/claim`
- Transaction history tab → `GET /api/waivers/:leagueId/transactions`

### 5. Trade Lab (`/trades`)

**Purpose**: Build and evaluate potential trades.

**Data needed**:
- All team rosters in the league → `GET /api/rosters/:leagueId/:teamId`
- Player projections → `GET /api/projections/:leagueId`
- Trade evaluation → `POST /api/trades/:leagueId/evaluate`

**UI elements**:
- Trade builder: two-column drag-and-drop (your players ↔ their players)
- "Evaluate Trade" button triggers the analytics service evaluation
- Trade result card: recommendation (accept/reject/neutral), category impact bars, risk factors list
- Trade history tab → `GET /api/trades/:leagueId/history`

### 6. Keeper Planner (`/keepers`)

**Purpose**: Plan which players to keep for next season.

**Data needed**:
- Current roster → `GET /api/rosters/:leagueId/:teamId`
- ROS projections → `GET /api/projections/:leagueId`
- Current keeper assignments → `GET /api/rosters/:leagueId/:teamId/keepers`

**UI elements**:
- Grid of all rostered players with projections and keeper eligibility
- Toggle keeper status (pitcher / hitter slots)
- Summary of keeper impact on draft pick costs
- Save button → `POST /api/rosters/:leagueId/:teamId/keepers`

## Environment Configuration

```typescript
// environments/environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api',
};

// environments/environment.prod.ts
export const environment = {
  production: true,
  apiUrl: '/api',  // Proxied in production
};
```

## Verification Checklist

- [ ] `ng build` compiles without errors
- [ ] All 6 feature modules lazy-load correctly
- [ ] Routing navigates between all pages
- [ ] `ApiService` methods match all NestJS backend endpoints from `03-nestjs-backend.md`
- [ ] Smart/dumb component pattern is consistently applied
- [ ] `LeagueService` persists active league across page navigation
- [ ] Angular Material components render correctly
- [ ] Responsive layout works on desktop (mobile is secondary)
