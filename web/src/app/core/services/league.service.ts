import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LeagueService {
  private activeLeagueId$ = new BehaviorSubject<string | null>(
    localStorage.getItem('activeLeagueId')
  );
  private activeTeamId$ = new BehaviorSubject<string | null>(
    localStorage.getItem('activeTeamId')
  );

  get leagueId$(): Observable<string | null> {
    return this.activeLeagueId$.asObservable();
  }

  get teamId$(): Observable<string | null> {
    return this.activeTeamId$.asObservable();
  }

  setActiveLeague(leagueId: string): void {
    this.activeLeagueId$.next(leagueId);
    localStorage.setItem('activeLeagueId', leagueId);
  }

  setActiveTeam(teamId: string): void {
    this.activeTeamId$.next(teamId);
    localStorage.setItem('activeTeamId', teamId);
  }

  getActiveLeagueId(): string | null {
    return this.activeLeagueId$.value;
  }

  getActiveTeamId(): string | null {
    return this.activeTeamId$.value;
  }
}
