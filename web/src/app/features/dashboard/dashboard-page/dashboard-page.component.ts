import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../core/services/api.service';
import { LeagueService } from '../../../core/services/league.service';
import { PlayerProjection } from '../../../core/models/player-projection.model';
import { SimulationResult } from '../../../core/models/simulation-result.model';
import { Team } from '../../../core/models/league.model';
import { StandingsWidgetComponent } from '../standings-widget/standings-widget.component';
import { MatchupPreviewComponent } from '../matchup-preview/matchup-preview.component';
import { ProjectionSummaryComponent } from '../projection-summary/projection-summary.component';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [
    CommonModule,
    StandingsWidgetComponent,
    MatchupPreviewComponent,
    ProjectionSummaryComponent,
  ],
  template: `
    <div class="dashboard-grid">
      <div class="dashboard-col-left">
        <app-standings-widget [teams]="teams"></app-standings-widget>
        <app-matchup-preview [result]="simulationResult"></app-matchup-preview>
      </div>
      <div class="dashboard-col-right">
        <app-projection-summary [players]="topPlayers"></app-projection-summary>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-grid {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 24px;
    }
    .dashboard-col-left {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }
    @media (max-width: 960px) {
      .dashboard-grid {
        grid-template-columns: 1fr;
      }
    }
  `],
})
export class DashboardPageComponent implements OnInit {
  teams: Team[] = [];
  simulationResult: SimulationResult | null = null;
  topPlayers: PlayerProjection[] = [];

  constructor(
    private api: ApiService,
    private league: LeagueService
  ) {}

  ngOnInit(): void {
    const leagueId = this.league.getActiveLeagueId();
    if (!leagueId) return;

    this.api.getLeague(leagueId).subscribe({
      next: (league) => {
        this.teams = (league.teams || []).sort((a, b) => a.rank - b.rank);
      },
      error: () => {},
    });

    const currentWeek = this.getCurrentWeek();
    this.api.getSimulationResults(leagueId, currentWeek).subscribe({
      next: (result) => (this.simulationResult = result),
      error: () => {},
    });

    this.api.getProjections(leagueId).subscribe({
      next: (projections) => {
        this.topPlayers = projections.slice(0, 10);
      },
      error: () => {},
    });
  }

  private getCurrentWeek(): number {
    const seasonStart = new Date(new Date().getFullYear(), 2, 20);
    const now = new Date();
    return Math.max(1, Math.ceil((now.getTime() - seasonStart.getTime()) / (7 * 24 * 60 * 60 * 1000)));
  }
}
