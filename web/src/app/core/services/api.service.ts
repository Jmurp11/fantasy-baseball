import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { shareReplay } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { PlayerProjection } from '../models/player-projection.model';
import { SimulationResult } from '../models/simulation-result.model';
import { TradeEvaluation } from '../models/trade-evaluation.model';
import { League } from '../models/league.model';
import { FreeAgent, KeeperAssignment, Transaction, WaiverClaim } from '../models/roster.model';
import { TeamRoster } from '../models/team.model';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = environment.apiUrl;
  private projectionsCache = new Map<string, Observable<PlayerProjection[]>>();

  constructor(private http: HttpClient) {}

  // --- Projections ---

  getProjections(leagueId: string): Observable<PlayerProjection[]> {
    const key = `projections-${leagueId}`;
    if (!this.projectionsCache.has(key)) {
      this.projectionsCache.set(
        key,
        this.http
          .get<PlayerProjection[]>(`${this.baseUrl}/projections/${leagueId}`)
          .pipe(shareReplay(1))
      );
    }
    return this.projectionsCache.get(key)!;
  }

  getPlayerProjection(leagueId: string, playerId: number): Observable<PlayerProjection> {
    return this.http.get<PlayerProjection>(
      `${this.baseUrl}/projections/${leagueId}/player/${playerId}`
    );
  }

  rebuildProjections(leagueId: string): Observable<unknown> {
    this.projectionsCache.delete(`projections-${leagueId}`);
    return this.http.post(`${this.baseUrl}/projections/${leagueId}/rebuild`, {});
  }

  // --- Simulation ---

  getSimulationResults(leagueId: string, week: number): Observable<SimulationResult> {
    return this.http.get<SimulationResult>(
      `${this.baseUrl}/simulation/${leagueId}/week/${week}`
    );
  }

  runSimulation(leagueId: string, week: number): Observable<unknown> {
    return this.http.post(`${this.baseUrl}/simulation/${leagueId}/run`, { week });
  }

  // --- Waivers ---

  getAvailablePlayers(leagueId: string): Observable<FreeAgent[]> {
    return this.http.get<FreeAgent[]>(`${this.baseUrl}/waivers/${leagueId}/available`);
  }

  getWaiverPriority(leagueId: string): Observable<unknown> {
    return this.http.get(`${this.baseUrl}/waivers/${leagueId}/priority`);
  }

  submitWaiverClaim(leagueId: string, claim: WaiverClaim): Observable<unknown> {
    return this.http.post(`${this.baseUrl}/waivers/${leagueId}/claim`, claim);
  }

  getTransactions(leagueId: string): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(`${this.baseUrl}/waivers/${leagueId}/transactions`);
  }

  // --- Trades ---

  evaluateTrade(
    leagueId: string,
    trade: { teamId: string; sendPlayerIds: number[]; receivePlayerIds: number[] }
  ): Observable<TradeEvaluation> {
    return this.http.post<TradeEvaluation>(
      `${this.baseUrl}/trades/${leagueId}/evaluate`,
      trade
    );
  }

  getTradeHistory(leagueId: string): Observable<unknown[]> {
    return this.http.get<unknown[]>(`${this.baseUrl}/trades/${leagueId}/history`);
  }

  // --- Leagues ---

  getLeagues(): Observable<League[]> {
    return this.http.get<League[]>(`${this.baseUrl}/leagues`);
  }

  getLeague(leagueId: string): Observable<League> {
    return this.http.get<League>(`${this.baseUrl}/leagues/${leagueId}`);
  }

  createLeague(league: Partial<League>): Observable<League> {
    return this.http.post<League>(`${this.baseUrl}/leagues`, league);
  }

  syncLeague(leagueId: string): Observable<unknown> {
    return this.http.post(`${this.baseUrl}/leagues/${leagueId}/sync`, {});
  }

  // --- Rosters ---

  getRoster(leagueId: string, teamId: string): Observable<TeamRoster> {
    return this.http.get<TeamRoster>(`${this.baseUrl}/rosters/${leagueId}/${teamId}`);
  }

  getKeepers(leagueId: string, teamId: string): Observable<KeeperAssignment[]> {
    return this.http.get<KeeperAssignment[]>(
      `${this.baseUrl}/rosters/${leagueId}/${teamId}/keepers`
    );
  }

  setKeepers(leagueId: string, teamId: string, keepers: KeeperAssignment[]): Observable<unknown> {
    return this.http.post(
      `${this.baseUrl}/rosters/${leagueId}/${teamId}/keepers`,
      keepers
    );
  }

  // --- Copilot ---

  askCopilot(leagueId: string, question: string): Observable<{ answer: string }> {
    return this.http.post<{ answer: string }>(
      `${this.baseUrl}/copilot/${leagueId}/ask`,
      { question }
    );
  }

  getCopilotRecommendations(leagueId: string): Observable<unknown[]> {
    return this.http.get<unknown[]>(`${this.baseUrl}/copilot/${leagueId}/recommendations`);
  }
}
