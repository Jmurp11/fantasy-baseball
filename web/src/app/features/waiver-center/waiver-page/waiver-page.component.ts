import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { ApiService } from '../../../core/services/api.service';
import { LeagueService } from '../../../core/services/league.service';
import { NotificationService } from '../../../core/services/notification.service';
import { FreeAgent, Transaction } from '../../../core/models/roster.model';
import { RosterPlayer } from '../../../core/models/team.model';
import { FreeAgentListComponent } from '../free-agent-list/free-agent-list.component';
import { ClaimDialogComponent, ClaimDialogData } from '../claim-dialog/claim-dialog.component';

@Component({
  selector: 'app-waiver-page',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatTabsModule,
    MatTableModule,
    MatCardModule,
    FreeAgentListComponent,
  ],
  template: `
    <h2>Waiver Center</h2>
    <mat-tab-group>
      <mat-tab label="Available Players">
        <app-free-agent-list
          [agents]="freeAgents"
          (claimPlayer)="onClaimPlayer($event)"
        ></app-free-agent-list>
      </mat-tab>
      <mat-tab label="Transaction History">
        <mat-card>
          <mat-card-content>
            <table mat-table [dataSource]="transactions" class="full-width" *ngIf="transactions.length > 0">
              <ng-container matColumnDef="date">
                <th mat-header-cell *matHeaderCellDef>Date</th>
                <td mat-cell *matCellDef="let t">{{ t.date | date }}</td>
              </ng-container>
              <ng-container matColumnDef="type">
                <th mat-header-cell *matHeaderCellDef>Type</th>
                <td mat-cell *matCellDef="let t">{{ t.type }}</td>
              </ng-container>
              <ng-container matColumnDef="player">
                <th mat-header-cell *matHeaderCellDef>Player</th>
                <td mat-cell *matCellDef="let t">{{ t.playerName }}</td>
              </ng-container>
              <ng-container matColumnDef="from">
                <th mat-header-cell *matHeaderCellDef>From</th>
                <td mat-cell *matCellDef="let t">{{ t.fromTeam }}</td>
              </ng-container>
              <ng-container matColumnDef="to">
                <th mat-header-cell *matHeaderCellDef>To</th>
                <td mat-cell *matCellDef="let t">{{ t.toTeam }}</td>
              </ng-container>
              <tr mat-header-row *matHeaderRowDef="txColumns"></tr>
              <tr mat-row *matRowDef="let row; columns: txColumns;"></tr>
            </table>
            <p *ngIf="transactions.length === 0" class="empty-state">No transactions yet.</p>
          </mat-card-content>
        </mat-card>
      </mat-tab>
    </mat-tab-group>
  `,
  styles: [`
    .full-width { width: 100%; }
    .empty-state { text-align: center; color: rgba(0,0,0,0.54); padding: 24px; }
    mat-tab-group { margin-top: 16px; }
  `],
})
export class WaiverPageComponent implements OnInit {
  freeAgents: FreeAgent[] = [];
  transactions: Transaction[] = [];
  roster: RosterPlayer[] = [];
  txColumns = ['date', 'type', 'player', 'from', 'to'];

  constructor(
    private api: ApiService,
    private league: LeagueService,
    private notification: NotificationService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    const leagueId = this.league.getActiveLeagueId();
    if (!leagueId) return;

    this.api.getAvailablePlayers(leagueId).subscribe({
      next: (data) => (this.freeAgents = data),
      error: () => {},
    });

    this.api.getTransactions(leagueId).subscribe({
      next: (data) => (this.transactions = data),
      error: () => {},
    });

    const teamId = this.league.getActiveTeamId();
    if (teamId) {
      this.api.getRoster(leagueId, teamId).subscribe({
        next: (data) => (this.roster = data.players || []),
        error: () => {},
      });
    }
  }

  onClaimPlayer(agent: FreeAgent): void {
    const dialogRef = this.dialog.open(ClaimDialogComponent, {
      width: '400px',
      data: { player: agent, roster: this.roster } as ClaimDialogData,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        const leagueId = this.league.getActiveLeagueId();
        if (!leagueId) return;
        this.api.submitWaiverClaim(leagueId, result).subscribe({
          next: () => this.notification.success('Waiver claim submitted!'),
          error: () => this.notification.error('Failed to submit waiver claim.'),
        });
      }
    });
  }
}
