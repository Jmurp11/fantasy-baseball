import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { PlayerProjection } from '../../../core/models/player-projection.model';
import { StatFormatPipe } from '../../../shared/pipes/stat-format.pipe';

@Component({
  selector: 'app-projection-summary',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatListModule, StatFormatPipe],
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>Top Projected Players</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <mat-list *ngIf="players.length > 0; else noData">
          <mat-list-item *ngFor="let p of players; let i = index">
            <span matListItemTitle>{{ i + 1 }}. {{ p.firstName }} {{ p.lastName }}</span>
            <span matListItemLine>
              {{ p.position }} | {{ p.team }} |
              <span *ngIf="isBatter(p)">
                AVG {{ p.avg | statFormat:'avg' }} | HR {{ p.hr | statFormat:'hr' }} | RBI {{ p.rbi | statFormat:'rbi' }}
              </span>
              <span *ngIf="!isBatter(p)">
                ERA {{ p.era | statFormat:'era' }} | K {{ p.strikeouts | statFormat:'strikeouts' }} | W {{ p.wins | statFormat:'wins' }}
              </span>
            </span>
          </mat-list-item>
        </mat-list>
        <ng-template #noData>
          <p class="empty-state">No projections available. Rebuild projections to get started.</p>
        </ng-template>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .empty-state {
      text-align: center;
      color: rgba(0,0,0,0.54);
      padding: 24px;
    }
  `],
})
export class ProjectionSummaryComponent {
  @Input() players: PlayerProjection[] = [];

  isBatter(player: PlayerProjection): boolean {
    return !['SP', 'RP', 'P'].includes(player.position);
  }
}
