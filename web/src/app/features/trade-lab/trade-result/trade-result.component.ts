import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { TradeEvaluation } from '../../../core/models/trade-evaluation.model';
import { CategoryBarComponent } from '../../../shared/components/category-bar/category-bar.component';

@Component({
  selector: 'app-trade-result',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatChipsModule, MatListModule, MatIconModule, CategoryBarComponent],
  template: `
    <mat-card *ngIf="evaluation" class="trade-result-card">
      <mat-card-header>
        <mat-card-title>Trade Evaluation</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <div class="recommendation">
          <mat-chip-set>
            <mat-chip [ngClass]="recommendationClass">
              <mat-icon>{{ recommendationIcon }}</mat-icon>
              {{ evaluation.recommendation | uppercase }}
            </mat-chip>
          </mat-chip-set>
        </div>

        <h4>Category Impact</h4>
        <app-category-bar [categoryWinProbs]="normalizedImpact"></app-category-bar>

        <h4>Risk Factors</h4>
        <mat-list *ngIf="evaluation.riskFactors.length > 0; else noRisks">
          <mat-list-item *ngFor="let risk of evaluation.riskFactors">
            <mat-icon matListItemIcon color="warn">warning</mat-icon>
            <span matListItemTitle>{{ risk }}</span>
          </mat-list-item>
        </mat-list>
        <ng-template #noRisks>
          <p class="no-risks">No significant risk factors identified.</p>
        </ng-template>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .recommendation {
      margin: 16px 0;
      display: flex;
      justify-content: center;
    }
    .accept { background-color: #4caf50 !important; color: white !important; }
    .reject { background-color: #f44336 !important; color: white !important; }
    .neutral { background-color: #ff9800 !important; color: white !important; }
    .no-risks { color: rgba(0,0,0,0.54); font-style: italic; padding: 8px 0; }
    h4 { margin-top: 24px; }
  `],
})
export class TradeResultComponent {
  @Input() evaluation: TradeEvaluation | null = null;

  get recommendationClass(): string {
    return this.evaluation?.recommendation || 'neutral';
  }

  get recommendationIcon(): string {
    switch (this.evaluation?.recommendation) {
      case 'accept': return 'thumb_up';
      case 'reject': return 'thumb_down';
      default: return 'thumbs_up_down';
    }
  }

  get normalizedImpact(): Record<string, number> {
    if (!this.evaluation) return {};
    const impact: Record<string, number> = {};
    for (const [key, val] of Object.entries(this.evaluation.netProjectionImpact)) {
      // Normalize impact to 0-1 range for the bar display
      impact[key] = Math.max(0, Math.min(1, 0.5 + val / 200));
    }
    return impact;
  }
}
