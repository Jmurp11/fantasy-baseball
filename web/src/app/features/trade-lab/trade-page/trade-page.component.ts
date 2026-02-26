import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatTabsModule } from '@angular/material/tabs';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { ApiService } from '../../../core/services/api.service';
import { LeagueService } from '../../../core/services/league.service';
import { NotificationService } from '../../../core/services/notification.service';
import { TradeEvaluation } from '../../../core/models/trade-evaluation.model';
import { RosterPlayer } from '../../../core/models/team.model';
import { Team } from '../../../core/models/league.model';
import { TradeBuilderComponent } from '../trade-builder/trade-builder.component';
import { TradeResultComponent } from '../trade-result/trade-result.component';

@Component({
  selector: 'app-trade-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatTabsModule,
    MatCardModule,
    MatTableModule,
    TradeBuilderComponent,
    TradeResultComponent,
  ],
  template: `
    <h2>Trade Lab</h2>
    <mat-tab-group>
      <mat-tab label="Build Trade">
        <div class="trade-setup">
          <mat-form-field appearance="outline">
            <mat-label>Trade Partner</mat-label>
            <mat-select [(value)]="selectedPartnerTeamId" (selectionChange)="onPartnerChange($event.value)">
              <mat-option *ngFor="let team of otherTeams" [value]="team.teamId">
                {{ team.name }}
              </mat-option>
            </mat-select>
          </mat-form-field>
        </div>
        <app-trade-builder
          [yourRoster]="yourRoster"
          [theirRoster]="theirRoster"
          (evaluate)="onEvaluate($event)"
        ></app-trade-builder>
        <app-trade-result
          *ngIf="tradeResult"
          [evaluation]="tradeResult"
        ></app-trade-result>
      </mat-tab>
      <mat-tab label="Trade History">
        <mat-card>
          <mat-card-content>
            <table mat-table [dataSource]="tradeHistory" class="full-width" *ngIf="tradeHistory.length > 0">
              <ng-container matColumnDef="date">
                <th mat-header-cell *matHeaderCellDef>Date</th>
                <td mat-cell *matCellDef="let t">{{ t.date }}</td>
              </ng-container>
              <ng-container matColumnDef="details">
                <th mat-header-cell *matHeaderCellDef>Details</th>
                <td mat-cell *matCellDef="let t">{{ t.details }}</td>
              </ng-container>
              <tr mat-header-row *matHeaderRowDef="['date', 'details']"></tr>
              <tr mat-row *matRowDef="let row; columns: ['date', 'details'];"></tr>
            </table>
            <p *ngIf="tradeHistory.length === 0" class="empty-state">No trade history.</p>
          </mat-card-content>
        </mat-card>
      </mat-tab>
    </mat-tab-group>
  `,
  styles: [`
    .trade-setup { margin: 16px 0; }
    .full-width { width: 100%; }
    .empty-state { text-align: center; color: rgba(0,0,0,0.54); padding: 24px; }
    mat-tab-group { margin-top: 16px; }
  `],
})
export class TradePageComponent implements OnInit {
  otherTeams: Team[] = [];
  yourRoster: RosterPlayer[] = [];
  theirRoster: RosterPlayer[] = [];
  selectedPartnerTeamId: string | null = null;
  tradeResult: TradeEvaluation | null = null;
  tradeHistory: { date: string; details: string }[] = [];

  constructor(
    private api: ApiService,
    private league: LeagueService,
    private notification: NotificationService
  ) {}

  ngOnInit(): void {
    const leagueId = this.league.getActiveLeagueId();
    if (!leagueId) return;

    this.api.getLeague(leagueId).subscribe({
      next: (league) => {
        const myTeamId = this.league.getActiveTeamId();
        this.otherTeams = (league.teams || []).filter((t) => t.teamId !== myTeamId);
      },
      error: () => {},
    });

    const teamId = this.league.getActiveTeamId();
    if (teamId) {
      this.api.getRoster(leagueId, teamId).subscribe({
        next: (data) => (this.yourRoster = data.players || []),
        error: () => {},
      });
    }

    this.api.getTradeHistory(leagueId).subscribe({
      next: (data) => (this.tradeHistory = data as { date: string; details: string }[]),
      error: () => {},
    });
  }

  onPartnerChange(teamId: string): void {
    const leagueId = this.league.getActiveLeagueId();
    if (!leagueId) return;
    this.api.getRoster(leagueId, teamId).subscribe({
      next: (data) => (this.theirRoster = data.players || []),
      error: () => {},
    });
  }

  onEvaluate(trade: { sendPlayerIds: number[]; receivePlayerIds: number[] }): void {
    const leagueId = this.league.getActiveLeagueId();
    const teamId = this.league.getActiveTeamId();
    if (!leagueId || !teamId) return;

    this.api
      .evaluateTrade(leagueId, { teamId, ...trade })
      .subscribe({
        next: (result) => {
          this.tradeResult = result;
          this.notification.success('Trade evaluated successfully!');
        },
        error: () => this.notification.error('Trade evaluation failed.'),
      });
  }
}
