import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { FreeAgent } from '../../../core/models/roster.model';

@Component({
  selector: 'app-free-agent-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatSelectModule,
    MatIconModule,
  ],
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>Available Free Agents</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <div class="filters-row">
          <mat-form-field appearance="outline">
            <mat-label>Position</mat-label>
            <mat-select [(value)]="positionFilter" (selectionChange)="applyFilter()">
              <mat-option value="ALL">All Positions</mat-option>
              <mat-option *ngFor="let pos of positions" [value]="pos">{{ pos }}</mat-option>
            </mat-select>
          </mat-form-field>
        </div>
        <table mat-table [dataSource]="filteredAgents" class="full-width">
          <ng-container matColumnDef="name">
            <th mat-header-cell *matHeaderCellDef>Player</th>
            <td mat-cell *matCellDef="let a">{{ a.firstName }} {{ a.lastName }}</td>
          </ng-container>
          <ng-container matColumnDef="position">
            <th mat-header-cell *matHeaderCellDef>Pos</th>
            <td mat-cell *matCellDef="let a">{{ a.position }}</td>
          </ng-container>
          <ng-container matColumnDef="team">
            <th mat-header-cell *matHeaderCellDef>Team</th>
            <td mat-cell *matCellDef="let a">{{ a.team }}</td>
          </ng-container>
          <ng-container matColumnDef="projectedPoints">
            <th mat-header-cell *matHeaderCellDef>Proj Pts</th>
            <td mat-cell *matCellDef="let a">{{ a.projectedPoints | number:'1.1-1' }}</td>
          </ng-container>
          <ng-container matColumnDef="ownership">
            <th mat-header-cell *matHeaderCellDef>Own%</th>
            <td mat-cell *matCellDef="let a">{{ a.ownershipPct | number:'1.0-0' }}%</td>
          </ng-container>
          <ng-container matColumnDef="actions">
            <th mat-header-cell *matHeaderCellDef></th>
            <td mat-cell *matCellDef="let a">
              <button mat-stroked-button color="primary" (click)="claimPlayer.emit(a)">
                <mat-icon>add</mat-icon> Claim
              </button>
            </td>
          </ng-container>
          <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
          <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
        </table>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .filters-row { margin-bottom: 8px; }
    .full-width { width: 100%; }
  `],
})
export class FreeAgentListComponent {
  @Input() agents: FreeAgent[] = [];
  @Output() claimPlayer = new EventEmitter<FreeAgent>();

  positionFilter = 'ALL';
  positions = ['C', '1B', '2B', 'SS', '3B', 'OF', 'SP', 'RP'];
  filteredAgents: FreeAgent[] = [];
  displayedColumns = ['name', 'position', 'team', 'projectedPoints', 'ownership', 'actions'];

  ngOnChanges(): void {
    this.applyFilter();
  }

  applyFilter(): void {
    if (this.positionFilter === 'ALL') {
      this.filteredAgents = this.agents;
    } else {
      this.filteredAgents = this.agents.filter((a) => a.position === this.positionFilter);
    }
  }
}
