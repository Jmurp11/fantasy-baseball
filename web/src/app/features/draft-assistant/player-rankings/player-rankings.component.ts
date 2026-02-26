import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { PlayerProjection } from '../../../core/models/player-projection.model';
import { StatFormatPipe } from '../../../shared/pipes/stat-format.pipe';

@Component({
  selector: 'app-player-rankings',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatIconModule,
    StatFormatPipe,
  ],
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>Player Rankings</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <div class="filters-row">
          <mat-form-field appearance="outline">
            <mat-label>Search</mat-label>
            <input matInput [(ngModel)]="searchText" (ngModelChange)="applyFilters()" placeholder="Player name...">
            <mat-icon matSuffix>search</mat-icon>
          </mat-form-field>
          <mat-form-field appearance="outline">
            <mat-label>Position</mat-label>
            <mat-select [(value)]="positionFilter" (selectionChange)="applyFilters()">
              <mat-option value="ALL">All</mat-option>
              <mat-option *ngFor="let pos of positions" [value]="pos">{{ pos }}</mat-option>
            </mat-select>
          </mat-form-field>
        </div>
        <table mat-table [dataSource]="filteredPlayers" class="full-width">
          <ng-container matColumnDef="rank">
            <th mat-header-cell *matHeaderCellDef>#</th>
            <td mat-cell *matCellDef="let p; let i = index">{{ i + 1 }}</td>
          </ng-container>
          <ng-container matColumnDef="name">
            <th mat-header-cell *matHeaderCellDef>Player</th>
            <td mat-cell *matCellDef="let p">{{ p.firstName }} {{ p.lastName }}</td>
          </ng-container>
          <ng-container matColumnDef="position">
            <th mat-header-cell *matHeaderCellDef>Pos</th>
            <td mat-cell *matCellDef="let p">{{ p.position }}</td>
          </ng-container>
          <ng-container matColumnDef="team">
            <th mat-header-cell *matHeaderCellDef>Team</th>
            <td mat-cell *matCellDef="let p">{{ p.team }}</td>
          </ng-container>
          <ng-container matColumnDef="hr">
            <th mat-header-cell *matHeaderCellDef>HR</th>
            <td mat-cell *matCellDef="let p">{{ p.hr | statFormat:'hr' }}</td>
          </ng-container>
          <ng-container matColumnDef="avg">
            <th mat-header-cell *matHeaderCellDef>AVG</th>
            <td mat-cell *matCellDef="let p">{{ p.avg | statFormat:'avg' }}</td>
          </ng-container>
          <ng-container matColumnDef="rbi">
            <th mat-header-cell *matHeaderCellDef>RBI</th>
            <td mat-cell *matCellDef="let p">{{ p.rbi | statFormat:'rbi' }}</td>
          </ng-container>
          <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
          <tr mat-row *matRowDef="let row; columns: displayedColumns;" (click)="playerSelected.emit(row)"></tr>
        </table>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .filters-row { display: flex; gap: 16px; margin-bottom: 8px; }
    .full-width { width: 100%; }
    tr.mat-mdc-row:hover { background-color: rgba(0,0,0,0.04); cursor: pointer; }
  `],
})
export class PlayerRankingsComponent {
  @Input() players: PlayerProjection[] = [];
  @Output() playerSelected = new EventEmitter<PlayerProjection>();

  searchText = '';
  positionFilter = 'ALL';
  positions = ['C', '1B', '2B', 'SS', '3B', 'OF', 'SP', 'RP'];
  filteredPlayers: PlayerProjection[] = [];
  displayedColumns = ['rank', 'name', 'position', 'team', 'hr', 'avg', 'rbi'];

  ngOnChanges(): void {
    this.applyFilters();
  }

  applyFilters(): void {
    let result = this.players;
    if (this.positionFilter !== 'ALL') {
      result = result.filter((p) => p.position === this.positionFilter);
    }
    if (this.searchText) {
      const search = this.searchText.toLowerCase();
      result = result.filter(
        (p) =>
          p.firstName.toLowerCase().includes(search) ||
          p.lastName.toLowerCase().includes(search)
      );
    }
    this.filteredPlayers = result;
  }
}
