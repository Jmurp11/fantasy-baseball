import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { ApiService } from '../../../core/services/api.service';
import { LeagueService } from '../../../core/services/league.service';
import { NotificationService } from '../../../core/services/notification.service';
import { KeeperAssignment } from '../../../core/models/roster.model';
import { KeeperGridComponent } from '../keeper-grid/keeper-grid.component';

@Component({
  selector: 'app-keeper-page',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    KeeperGridComponent,
  ],
  template: `
    <div class="keeper-header">
      <h2>Keeper Planner</h2>
      <button mat-raised-button color="primary" (click)="saveKeepers()">
        <mat-icon>save</mat-icon>
        Save Keepers
      </button>
    </div>

    <mat-card class="keeper-summary">
      <mat-card-content>
        <div class="summary-stats">
          <div class="summary-item">
            <span class="summary-label">Keepers Selected</span>
            <span class="summary-value">{{ keepersSelected }}</span>
          </div>
          <div class="summary-item">
            <span class="summary-label">Total Cost</span>
            <span class="summary-value">{{ totalCost | currency }}</span>
          </div>
          <div class="summary-item">
            <span class="summary-label">Rounds Used</span>
            <span class="summary-value">{{ roundsUsed }}</span>
          </div>
        </div>
      </mat-card-content>
    </mat-card>

    <app-keeper-grid
      [keepers]="keepers"
      (keeperToggled)="onKeeperToggled($event)"
    ></app-keeper-grid>
  `,
  styles: [`
    .keeper-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }
    .keeper-summary { margin-bottom: 24px; }
    .summary-stats {
      display: flex;
      gap: 48px;
      justify-content: center;
    }
    .summary-item { text-align: center; }
    .summary-label {
      display: block;
      font-size: 12px;
      color: rgba(0,0,0,0.54);
      text-transform: uppercase;
    }
    .summary-value {
      display: block;
      font-size: 28px;
      font-weight: 500;
    }
  `],
})
export class KeeperPageComponent implements OnInit {
  keepers: KeeperAssignment[] = [];

  constructor(
    private api: ApiService,
    private league: LeagueService,
    private notification: NotificationService
  ) {}

  get keepersSelected(): number {
    return this.keepers.filter((k) => k.isKeeper).length;
  }

  get totalCost(): number {
    return this.keepers.filter((k) => k.isKeeper).reduce((sum, k) => sum + k.keeperCost, 0);
  }

  get roundsUsed(): string {
    return this.keepers
      .filter((k) => k.isKeeper)
      .map((k) => k.keeperRound)
      .sort((a, b) => a - b)
      .join(', ') || 'None';
  }

  ngOnInit(): void {
    const leagueId = this.league.getActiveLeagueId();
    const teamId = this.league.getActiveTeamId();
    if (!leagueId || !teamId) return;

    this.api.getKeepers(leagueId, teamId).subscribe({
      next: (data) => (this.keepers = data),
      error: () => {},
    });
  }

  onKeeperToggled(_keeper: KeeperAssignment): void {
    // State is mutated in the grid component, summary recalculates via getters
  }

  saveKeepers(): void {
    const leagueId = this.league.getActiveLeagueId();
    const teamId = this.league.getActiveTeamId();
    if (!leagueId || !teamId) return;

    const selectedKeepers = this.keepers.filter((k) => k.isKeeper);
    this.api.setKeepers(leagueId, teamId, selectedKeepers).subscribe({
      next: () => this.notification.success('Keepers saved successfully!'),
      error: () => this.notification.error('Failed to save keepers.'),
    });
  }
}
