import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ApiService } from '../../../core/services/api.service';
import { LeagueService } from '../../../core/services/league.service';
import { NotificationService } from '../../../core/services/notification.service';
import { SimulationResult } from '../../../core/models/simulation-result.model';
import { PlayerProjection } from '../../../core/models/player-projection.model';
import { CategoryBreakdownComponent } from '../category-breakdown/category-breakdown.component';
import { SimulationChartComponent } from '../simulation-chart/simulation-chart.component';
import { StatTableComponent } from '../../../shared/components/stat-table/stat-table.component';

@Component({
  selector: 'app-matchup-page',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    CategoryBreakdownComponent,
    SimulationChartComponent,
    StatTableComponent,
  ],
  template: `
    <div class="matchup-header">
      <h2>Matchup Analysis - Week {{ currentWeek }}</h2>
      <button
        mat-raised-button
        color="primary"
        (click)="onRunSimulation()"
        [disabled]="isSimulating"
      >
        <mat-icon>casino</mat-icon>
        {{ isSimulating ? 'Running...' : 'Run Simulation' }}
      </button>
    </div>

    <div class="matchup-grid" *ngIf="simulationResult; else loading">
      <div class="matchup-col">
        <app-simulation-chart
          [winProbability]="simulationResult.winProbability"
        ></app-simulation-chart>
      </div>
      <div class="matchup-col">
        <app-category-breakdown
          [categoryWinProbs]="simulationResult.categoryWinProbs"
        ></app-category-breakdown>
      </div>
    </div>

    <div class="player-comparison" *ngIf="projections.length > 0">
      <h3>Player Projections</h3>
      <app-stat-table [players]="projections"></app-stat-table>
    </div>

    <ng-template #loading>
      <div class="loading-state">
        <mat-spinner *ngIf="isLoading" diameter="48"></mat-spinner>
        <p *ngIf="!isLoading">No simulation data yet. Click "Run Simulation" to get started.</p>
      </div>
    </ng-template>
  `,
  styles: [`
    .matchup-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }
    .matchup-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
      margin-bottom: 24px;
    }
    .player-comparison { margin-top: 24px; }
    .loading-state {
      text-align: center;
      padding: 48px;
      color: rgba(0,0,0,0.54);
    }
    @media (max-width: 960px) {
      .matchup-grid { grid-template-columns: 1fr; }
    }
  `],
})
export class MatchupPageComponent implements OnInit {
  simulationResult: SimulationResult | null = null;
  projections: PlayerProjection[] = [];
  currentWeek = 1;
  isSimulating = false;
  isLoading = true;

  constructor(
    private api: ApiService,
    private league: LeagueService,
    private notification: NotificationService
  ) {}

  ngOnInit(): void {
    this.currentWeek = this.getCurrentWeek();
    const leagueId = this.league.getActiveLeagueId();
    if (!leagueId) {
      this.isLoading = false;
      return;
    }

    this.api.getSimulationResults(leagueId, this.currentWeek).subscribe({
      next: (result) => {
        this.simulationResult = result;
        this.isLoading = false;
      },
      error: () => (this.isLoading = false),
    });

    this.api.getProjections(leagueId).subscribe({
      next: (data) => (this.projections = data),
      error: () => {},
    });
  }

  onRunSimulation(): void {
    const leagueId = this.league.getActiveLeagueId();
    if (!leagueId) return;

    this.isSimulating = true;
    this.api.runSimulation(leagueId, this.currentWeek).subscribe({
      next: () => {
        this.notification.success('Simulation complete!');
        this.api.getSimulationResults(leagueId, this.currentWeek).subscribe({
          next: (result) => {
            this.simulationResult = result;
            this.isSimulating = false;
          },
          error: () => (this.isSimulating = false),
        });
      },
      error: () => {
        this.notification.error('Simulation failed.');
        this.isSimulating = false;
      },
    });
  }

  private getCurrentWeek(): number {
    const seasonStart = new Date(new Date().getFullYear(), 2, 20);
    const now = new Date();
    return Math.max(1, Math.ceil((now.getTime() - seasonStart.getTime()) / (7 * 24 * 60 * 60 * 1000)));
  }
}
