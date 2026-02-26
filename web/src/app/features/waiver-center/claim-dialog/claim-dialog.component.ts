import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatRadioModule } from '@angular/material/radio';
import { FormsModule } from '@angular/forms';
import { FreeAgent } from '../../../core/models/roster.model';
import { RosterPlayer } from '../../../core/models/team.model';

export interface ClaimDialogData {
  player: FreeAgent;
  roster: RosterPlayer[];
}

@Component({
  selector: 'app-claim-dialog',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatRadioModule, FormsModule],
  template: `
    <h2 mat-dialog-title>Claim {{ data.player.firstName }} {{ data.player.lastName }}</h2>
    <mat-dialog-content>
      <p>Select a player to drop:</p>
      <mat-radio-group [(ngModel)]="selectedDropPlayerId" class="drop-list">
        <mat-radio-button
          *ngFor="let p of data.roster"
          [value]="p.playerId"
          class="drop-item"
        >
          {{ p.firstName }} {{ p.lastName }} ({{ p.position }})
        </mat-radio-button>
      </mat-radio-group>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button
        mat-raised-button
        color="primary"
        [disabled]="!selectedDropPlayerId"
        (click)="confirm()"
      >
        Submit Claim
      </button>
    </mat-dialog-actions>
  `,
  styles: [`
    .drop-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin: 16px 0;
    }
    .drop-item { margin-bottom: 4px; }
  `],
})
export class ClaimDialogComponent {
  selectedDropPlayerId: number | null = null;

  constructor(
    public dialogRef: MatDialogRef<ClaimDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ClaimDialogData
  ) {}

  confirm(): void {
    this.dialogRef.close({
      addPlayerId: this.data.player.playerId,
      dropPlayerId: this.selectedDropPlayerId,
    });
  }
}
