import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { KeeperAssignment } from '../../../core/models/roster.model';
import { StatFormatPipe } from '../../../shared/pipes/stat-format.pipe';

@Component({
  selector: 'app-keeper-grid',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatCardModule, MatSlideToggleModule, StatFormatPipe],
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>Roster - Keeper Selections</mat-card-title>
        <mat-card-subtitle>Toggle players you want to keep for next season</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <table mat-table [dataSource]="keepers" class="full-width" *ngIf="keepers.length > 0">
          <ng-container matColumnDef="keep">
            <th mat-header-cell *matHeaderCellDef>Keep</th>
            <td mat-cell *matCellDef="let k">
              <mat-slide-toggle
                [checked]="k.isKeeper"
                (change)="onToggle(k)"
                color="primary"
              ></mat-slide-toggle>
            </td>
          </ng-container>
          <ng-container matColumnDef="name">
            <th mat-header-cell *matHeaderCellDef>Player</th>
            <td mat-cell *matCellDef="let k">{{ k.firstName }} {{ k.lastName }}</td>
          </ng-container>
          <ng-container matColumnDef="position">
            <th mat-header-cell *matHeaderCellDef>Pos</th>
            <td mat-cell *matCellDef="let k">{{ k.position }}</td>
          </ng-container>
          <ng-container matColumnDef="keeperRound">
            <th mat-header-cell *matHeaderCellDef>Round Cost</th>
            <td mat-cell *matCellDef="let k">{{ k.keeperRound }}</td>
          </ng-container>
          <ng-container matColumnDef="keeperCost">
            <th mat-header-cell *matHeaderCellDef>$ Cost</th>
            <td mat-cell *matCellDef="let k">{{ k.keeperCost | currency }}</td>
          </ng-container>
          <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
          <tr mat-row *matRowDef="let row; columns: displayedColumns;"
              [class.keeper-selected]="row.isKeeper"></tr>
        </table>
        <p *ngIf="keepers.length === 0" class="empty-state">No keeper data available.</p>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .full-width { width: 100%; }
    .keeper-selected { background-color: rgba(76, 175, 80, 0.08); }
    .empty-state { text-align: center; color: rgba(0,0,0,0.54); padding: 24px; }
  `],
})
export class KeeperGridComponent {
  @Input() keepers: KeeperAssignment[] = [];
  @Output() keeperToggled = new EventEmitter<KeeperAssignment>();

  displayedColumns = ['keep', 'name', 'position', 'keeperRound', 'keeperCost'];

  onToggle(keeper: KeeperAssignment): void {
    keeper.isKeeper = !keeper.isKeeper;
    this.keeperToggled.emit(keeper);
  }
}
