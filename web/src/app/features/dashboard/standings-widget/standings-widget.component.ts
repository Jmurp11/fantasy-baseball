import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { Team } from '../../../core/models/league.model';

@Component({
  selector: 'app-standings-widget',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatCardModule],
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>League Standings</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <table mat-table [dataSource]="teams" class="full-width" *ngIf="teams.length > 0">
          <ng-container matColumnDef="rank">
            <th mat-header-cell *matHeaderCellDef>#</th>
            <td mat-cell *matCellDef="let t">{{ t.rank }}</td>
          </ng-container>
          <ng-container matColumnDef="name">
            <th mat-header-cell *matHeaderCellDef>Team</th>
            <td mat-cell *matCellDef="let t">{{ t.name }}</td>
          </ng-container>
          <ng-container matColumnDef="record">
            <th mat-header-cell *matHeaderCellDef>Record</th>
            <td mat-cell *matCellDef="let t">{{ t.wins }}-{{ t.losses }}-{{ t.ties }}</td>
          </ng-container>
          <ng-container matColumnDef="pf">
            <th mat-header-cell *matHeaderCellDef>PF</th>
            <td mat-cell *matCellDef="let t">{{ t.pointsFor | number:'1.1-1' }}</td>
          </ng-container>
          <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
          <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
        </table>
        <p *ngIf="teams.length === 0" class="empty-state">No standings data available.</p>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .full-width { width: 100%; }
    .empty-state {
      text-align: center;
      color: rgba(0,0,0,0.54);
      padding: 24px;
    }
  `],
})
export class StandingsWidgetComponent {
  @Input() teams: Team[] = [];
  displayedColumns = ['rank', 'name', 'record', 'pf'];
}
