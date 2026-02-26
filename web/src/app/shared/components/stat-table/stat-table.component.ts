import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { PlayerProjection } from '../../../core/models/player-projection.model';
import { StatFormatPipe } from '../../pipes/stat-format.pipe';

@Component({
  selector: 'app-stat-table',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatSortModule, StatFormatPipe],
  template: `
    <div class="stat-table-wrapper">
      <table mat-table [dataSource]="players" matSort class="full-width">
        <ng-container matColumnDef="name">
          <th mat-header-cell *matHeaderCellDef mat-sort-header>Player</th>
          <td mat-cell *matCellDef="let p">{{ p.firstName }} {{ p.lastName }}</td>
        </ng-container>

        <ng-container matColumnDef="position">
          <th mat-header-cell *matHeaderCellDef mat-sort-header>Pos</th>
          <td mat-cell *matCellDef="let p">{{ p.position }}</td>
        </ng-container>

        <ng-container matColumnDef="team">
          <th mat-header-cell *matHeaderCellDef mat-sort-header>Team</th>
          <td mat-cell *matCellDef="let p">{{ p.team }}</td>
        </ng-container>

        <ng-container *ngFor="let col of statColumns" [matColumnDef]="col">
          <th mat-header-cell *matHeaderCellDef mat-sort-header>{{ col | uppercase }}</th>
          <td mat-cell *matCellDef="let p">{{ p[col] | statFormat:col }}</td>
        </ng-container>

        <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
        <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
      </table>
    </div>
  `,
  styles: [`
    .stat-table-wrapper { overflow-x: auto; }
    .full-width { width: 100%; }
  `],
})
export class StatTableComponent {
  @Input() players: PlayerProjection[] = [];
  @Input() statColumns: string[] = ['avg', 'hr', 'rbi', 'sb', 'ops'];
  @Input() showPitching = false;

  get displayedColumns(): string[] {
    return ['name', 'position', 'team', ...this.statColumns];
  }
}
