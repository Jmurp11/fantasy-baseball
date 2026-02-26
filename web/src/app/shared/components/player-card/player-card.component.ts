import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { PlayerProjection } from '../../../core/models/player-projection.model';
import { StatFormatPipe } from '../../pipes/stat-format.pipe';

@Component({
  selector: 'app-player-card',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatChipsModule, StatFormatPipe],
  template: `
    <mat-card class="player-card" *ngIf="player">
      <mat-card-header>
        <mat-card-title>{{ player.firstName }} {{ player.lastName }}</mat-card-title>
        <mat-card-subtitle>
          <mat-chip-set>
            <mat-chip>{{ player.position }}</mat-chip>
            <mat-chip>{{ player.team }}</mat-chip>
          </mat-chip-set>
        </mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <div class="stats-grid" *ngIf="isBatter">
          <div class="stat-item">
            <span class="stat-label">AVG</span>
            <span class="stat-value">{{ player.avg | statFormat:'avg' }}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">HR</span>
            <span class="stat-value">{{ player.hr | statFormat:'hr' }}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">RBI</span>
            <span class="stat-value">{{ player.rbi | statFormat:'rbi' }}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">SB</span>
            <span class="stat-value">{{ player.sb | statFormat:'sb' }}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">OPS</span>
            <span class="stat-value">{{ player.ops | statFormat:'ops' }}</span>
          </div>
        </div>
        <div class="stats-grid" *ngIf="!isBatter">
          <div class="stat-item">
            <span class="stat-label">W</span>
            <span class="stat-value">{{ player.wins | statFormat:'wins' }}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">K</span>
            <span class="stat-value">{{ player.strikeouts | statFormat:'strikeouts' }}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">ERA</span>
            <span class="stat-value">{{ player.era | statFormat:'era' }}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">WHIP</span>
            <span class="stat-value">{{ player.whip | statFormat:'whip' }}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">SV+H</span>
            <span class="stat-value">{{ player.savesHolds | statFormat:'savesHolds' }}</span>
          </div>
        </div>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .player-card { margin-bottom: 12px; }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 8px;
      margin-top: 12px;
    }
    .stat-item { text-align: center; }
    .stat-label {
      display: block;
      font-size: 11px;
      color: rgba(0, 0, 0, 0.54);
      text-transform: uppercase;
    }
    .stat-value {
      display: block;
      font-size: 18px;
      font-weight: 500;
    }
  `],
})
export class PlayerCardComponent {
  @Input() player!: PlayerProjection;

  get isBatter(): boolean {
    const pitcherPositions = ['SP', 'RP', 'P'];
    return !pitcherPositions.includes(this.player?.position);
  }
}
