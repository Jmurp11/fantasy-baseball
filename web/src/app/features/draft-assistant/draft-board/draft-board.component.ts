import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';

export interface DraftPick {
  round: number;
  pick: number;
  teamName: string;
  playerName: string;
  position: string;
}

@Component({
  selector: 'app-draft-board',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatCardModule],
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>Draft Board</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <div class="draft-board-scroll" *ngIf="picks.length > 0; else noData">
          <table mat-table [dataSource]="picks" class="full-width">
            <ng-container matColumnDef="round">
              <th mat-header-cell *matHeaderCellDef>Rd</th>
              <td mat-cell *matCellDef="let p">{{ p.round }}</td>
            </ng-container>
            <ng-container matColumnDef="pick">
              <th mat-header-cell *matHeaderCellDef>Pick</th>
              <td mat-cell *matCellDef="let p">{{ p.pick }}</td>
            </ng-container>
            <ng-container matColumnDef="team">
              <th mat-header-cell *matHeaderCellDef>Team</th>
              <td mat-cell *matCellDef="let p">{{ p.teamName }}</td>
            </ng-container>
            <ng-container matColumnDef="player">
              <th mat-header-cell *matHeaderCellDef>Player</th>
              <td mat-cell *matCellDef="let p">{{ p.playerName }}</td>
            </ng-container>
            <ng-container matColumnDef="position">
              <th mat-header-cell *matHeaderCellDef>Pos</th>
              <td mat-cell *matCellDef="let p">{{ p.position }}</td>
            </ng-container>
            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
          </table>
        </div>
        <ng-template #noData>
          <p class="empty-state">No draft picks recorded yet.</p>
        </ng-template>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .draft-board-scroll { overflow-x: auto; }
    .full-width { width: 100%; }
    .empty-state { text-align: center; color: rgba(0,0,0,0.54); padding: 24px; }
  `],
})
export class DraftBoardComponent {
  @Input() picks: DraftPick[] = [];
  displayedColumns = ['round', 'pick', 'team', 'player', 'position'];
}
