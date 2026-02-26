import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { CategoryBarComponent } from '../../../shared/components/category-bar/category-bar.component';

@Component({
  selector: 'app-category-breakdown',
  standalone: true,
  imports: [CommonModule, MatCardModule, CategoryBarComponent],
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>Category Breakdown</mat-card-title>
        <mat-card-subtitle>Win probability per scoring category</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <app-category-bar
          *ngIf="hasData; else noData"
          [categoryWinProbs]="categoryWinProbs"
        ></app-category-bar>
        <ng-template #noData>
          <p class="empty-state">Run a simulation to see category breakdown.</p>
        </ng-template>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .empty-state { text-align: center; color: rgba(0,0,0,0.54); padding: 24px; }
  `],
})
export class CategoryBreakdownComponent {
  @Input() categoryWinProbs: Record<string, number> = {};

  get hasData(): boolean {
    return Object.keys(this.categoryWinProbs).length > 0;
  }
}
