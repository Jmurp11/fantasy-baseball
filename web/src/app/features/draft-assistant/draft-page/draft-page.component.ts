import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../core/services/api.service';
import { LeagueService } from '../../../core/services/league.service';
import { PlayerProjection } from '../../../core/models/player-projection.model';
import { DraftBoardComponent, DraftPick } from '../draft-board/draft-board.component';
import { PlayerRankingsComponent } from '../player-rankings/player-rankings.component';
import { PlayerCardComponent } from '../../../shared/components/player-card/player-card.component';

@Component({
  selector: 'app-draft-page',
  standalone: true,
  imports: [
    CommonModule,
    DraftBoardComponent,
    PlayerRankingsComponent,
    PlayerCardComponent,
  ],
  template: `
    <div class="draft-layout">
      <div class="draft-main">
        <app-draft-board [picks]="draftPicks"></app-draft-board>
        <app-player-rankings
          [players]="projections"
          (playerSelected)="onPlayerSelected($event)"
        ></app-player-rankings>
      </div>
      <div class="draft-sidebar" *ngIf="selectedPlayer">
        <h3>Player Detail</h3>
        <app-player-card [player]="selectedPlayer"></app-player-card>
      </div>
    </div>
  `,
  styles: [`
    .draft-layout {
      display: grid;
      grid-template-columns: 1fr 320px;
      gap: 24px;
    }
    .draft-main {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }
    @media (max-width: 960px) {
      .draft-layout { grid-template-columns: 1fr; }
    }
  `],
})
export class DraftPageComponent implements OnInit {
  projections: PlayerProjection[] = [];
  draftPicks: DraftPick[] = [];
  selectedPlayer: PlayerProjection | null = null;

  constructor(
    private api: ApiService,
    private league: LeagueService
  ) {}

  ngOnInit(): void {
    const leagueId = this.league.getActiveLeagueId();
    if (!leagueId) return;

    this.api.getProjections(leagueId).subscribe({
      next: (data) => (this.projections = data),
      error: () => {},
    });

    this.api.getLeague(leagueId).subscribe({
      next: () => {
        // Draft picks would be extracted from league data
        this.draftPicks = [];
      },
      error: () => {},
    });
  }

  onPlayerSelected(player: PlayerProjection): void {
    this.selectedPlayer = player;
  }
}
