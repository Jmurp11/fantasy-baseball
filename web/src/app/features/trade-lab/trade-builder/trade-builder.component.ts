import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { RosterPlayer } from '../../../core/models/team.model';

@Component({
  selector: 'app-trade-builder',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatListModule,
    MatButtonModule,
    MatIconModule,
    MatCheckboxModule,
  ],
  template: `
    <div class="trade-columns">
      <mat-card class="trade-side">
        <mat-card-header>
          <mat-card-title>Your Players</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <mat-selection-list #yourList (selectionChange)="onYourSelectionChange(yourList.selectedOptions.selected)">
            <mat-list-option *ngFor="let p of yourRoster" [value]="p.playerId">
              {{ p.firstName }} {{ p.lastName }} ({{ p.position }})
            </mat-list-option>
          </mat-selection-list>
        </mat-card-content>
      </mat-card>

      <div class="trade-arrow">
        <mat-icon>swap_horiz</mat-icon>
      </div>

      <mat-card class="trade-side">
        <mat-card-header>
          <mat-card-title>Their Players</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <mat-selection-list #theirList (selectionChange)="onTheirSelectionChange(theirList.selectedOptions.selected)">
            <mat-list-option *ngFor="let p of theirRoster" [value]="p.playerId">
              {{ p.firstName }} {{ p.lastName }} ({{ p.position }})
            </mat-list-option>
          </mat-selection-list>
        </mat-card-content>
      </mat-card>
    </div>

    <div class="trade-actions">
      <button
        mat-raised-button
        color="primary"
        [disabled]="selectedSendIds.length === 0 || selectedReceiveIds.length === 0"
        (click)="evaluate.emit({ sendPlayerIds: selectedSendIds, receivePlayerIds: selectedReceiveIds })"
      >
        <mat-icon>analytics</mat-icon>
        Evaluate Trade
      </button>
    </div>
  `,
  styles: [`
    .trade-columns {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      gap: 16px;
      align-items: start;
    }
    .trade-arrow {
      display: flex;
      align-items: center;
      justify-content: center;
      padding-top: 80px;
    }
    .trade-arrow mat-icon { font-size: 48px; width: 48px; height: 48px; color: rgba(0,0,0,0.38); }
    .trade-actions { margin-top: 24px; text-align: center; }
    @media (max-width: 768px) {
      .trade-columns { grid-template-columns: 1fr; }
      .trade-arrow { padding-top: 0; }
    }
  `],
})
export class TradeBuilderComponent {
  @Input() yourRoster: RosterPlayer[] = [];
  @Input() theirRoster: RosterPlayer[] = [];
  @Output() evaluate = new EventEmitter<{ sendPlayerIds: number[]; receivePlayerIds: number[] }>();

  selectedSendIds: number[] = [];
  selectedReceiveIds: number[] = [];

  onYourSelectionChange(selected: { value: number }[]): void {
    this.selectedSendIds = selected.map((s) => s.value);
  }

  onTheirSelectionChange(selected: { value: number }[]): void {
    this.selectedReceiveIds = selected.map((s) => s.value);
  }
}
