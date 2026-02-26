import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { SimulationResult } from '../../../core/models/simulation-result.model';
import { ProbabilityPipe } from '../../../shared/pipes/probability.pipe';

@Component({
  selector: 'app-matchup-preview',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatProgressBarModule, ProbabilityPipe],
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>This Week's Matchup</mat-card-title>
        <mat-card-subtitle *ngIf="result">Week {{ result.week }}</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <div *ngIf="result; else noData">
          <div class="matchup-header">
            <span class="team-name">Your Team</span>
            <span class="vs">vs</span>
            <span class="team-name">Opponent</span>
          </div>
          <div class="win-probability">
            <span class="prob-label">Win Probability</span>
            <mat-progress-bar
              mode="determinate"
              [value]="result.winProbability * 100"
              [color]="result.winProbability >= 0.5 ? 'primary' : 'warn'"
            ></mat-progress-bar>
            <span class="prob-value">{{ result.winProbability | probability }}</span>
          </div>
        </div>
        <ng-template #noData>
          <p class="empty-state">No simulation data for this week yet.</p>
        </ng-template>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .matchup-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
      padding: 12px 0;
    }
    .team-name { font-weight: 500; font-size: 16px; }
    .vs { color: rgba(0,0,0,0.54); font-style: italic; }
    .win-probability {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .prob-label { font-size: 13px; width: 120px; }
    mat-progress-bar { flex: 1; }
    .prob-value { font-weight: 500; width: 60px; text-align: right; }
    .empty-state {
      text-align: center;
      color: rgba(0,0,0,0.54);
      padding: 24px;
    }
  `],
})
export class MatchupPreviewComponent {
  @Input() result: SimulationResult | null = null;
}
