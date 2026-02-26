import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { LeagueService } from '../../core/services/league.service';
import { ApiService } from '../../core/services/api.service';
import { League } from '../../core/models/league.model';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatSelectModule,
    MatFormFieldModule,
  ],
  template: `
    <mat-toolbar color="primary" class="app-toolbar">
      <button mat-icon-button (click)="toggleSidenav.emit()">
        <mat-icon>menu</mat-icon>
      </button>
      <span class="app-title">Fantasy Baseball Front Office</span>
      <span class="spacer"></span>
      <mat-form-field appearance="outline" class="league-select" *ngIf="leagues.length > 0">
        <mat-select
          [value]="selectedLeagueId"
          (selectionChange)="onLeagueChange($event.value)"
          placeholder="Select League"
        >
          <mat-option *ngFor="let league of leagues" [value]="league.leagueId">
            {{ league.name }}
          </mat-option>
        </mat-select>
      </mat-form-field>
    </mat-toolbar>
  `,
  styles: [`
    .app-toolbar {
      position: sticky;
      top: 0;
      z-index: 1000;
    }
    .app-title {
      margin-left: 8px;
      font-size: 18px;
    }
    .spacer { flex: 1; }
    .league-select {
      width: 220px;
      margin-bottom: -1.25em;
    }
    :host ::ng-deep .league-select .mat-mdc-form-field-subscript-wrapper {
      display: none;
    }
    :host ::ng-deep .league-select .mat-mdc-text-field-wrapper {
      background-color: rgba(255,255,255,0.15);
    }
    :host ::ng-deep .league-select .mat-mdc-select-value,
    :host ::ng-deep .league-select .mat-mdc-select-arrow {
      color: white;
    }
  `],
})
export class HeaderComponent implements OnInit {
  @Output() toggleSidenav = new EventEmitter<void>();

  leagues: League[] = [];
  selectedLeagueId: string | null = null;

  constructor(
    private leagueService: LeagueService,
    private apiService: ApiService
  ) {}

  ngOnInit(): void {
    this.selectedLeagueId = this.leagueService.getActiveLeagueId();
    this.apiService.getLeagues().subscribe({
      next: (leagues) => {
        this.leagues = leagues;
        if (!this.selectedLeagueId && leagues.length > 0) {
          this.onLeagueChange(leagues[0].leagueId);
        }
      },
      error: () => {
        // API not available yet, that's okay
      },
    });
  }

  onLeagueChange(leagueId: string): void {
    this.selectedLeagueId = leagueId;
    this.leagueService.setActiveLeague(leagueId);
  }
}
