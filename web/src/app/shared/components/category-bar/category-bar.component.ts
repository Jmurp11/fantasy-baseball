import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { ProbabilityPipe } from '../../pipes/probability.pipe';

@Component({
  selector: 'app-category-bar',
  standalone: true,
  imports: [CommonModule, MatProgressBarModule, ProbabilityPipe],
  template: `
    <div class="category-bar-container">
      <div class="category-row" *ngFor="let cat of categories">
        <span class="category-name">{{ cat.name }}</span>
        <mat-progress-bar
          [mode]="'determinate'"
          [value]="cat.value * 100"
          [color]="cat.value >= 0.5 ? 'primary' : 'warn'"
        ></mat-progress-bar>
        <span class="category-value">{{ cat.value | probability }}</span>
      </div>
    </div>
  `,
  styles: [`
    .category-bar-container { padding: 8px 0; }
    .category-row {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 8px;
    }
    .category-name {
      width: 80px;
      font-size: 13px;
      font-weight: 500;
      text-transform: uppercase;
    }
    mat-progress-bar { flex: 1; }
    .category-value {
      width: 60px;
      text-align: right;
      font-weight: 500;
    }
  `],
})
export class CategoryBarComponent {
  @Input() categoryWinProbs: Record<string, number> = {};

  get categories(): { name: string; value: number }[] {
    return Object.entries(this.categoryWinProbs).map(([name, value]) => ({
      name,
      value,
    }));
  }
}
