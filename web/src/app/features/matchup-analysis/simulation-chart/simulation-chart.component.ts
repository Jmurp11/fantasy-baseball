import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { NgChartsModule } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';

@Component({
  selector: 'app-simulation-chart',
  standalone: true,
  imports: [CommonModule, MatCardModule, NgChartsModule],
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>Win Probability Distribution</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <div class="chart-container" *ngIf="winProbability != null; else noData">
          <canvas baseChart
            [data]="chartData"
            [options]="chartOptions"
            [type]="'doughnut'">
          </canvas>
          <div class="chart-center-label">
            {{ (winProbability * 100) | number:'1.1-1' }}%
          </div>
        </div>
        <ng-template #noData>
          <p class="empty-state">No simulation data available.</p>
        </ng-template>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .chart-container {
      position: relative;
      width: 250px;
      height: 250px;
      margin: 0 auto;
    }
    .chart-center-label {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-size: 32px;
      font-weight: 500;
    }
    .empty-state { text-align: center; color: rgba(0,0,0,0.54); padding: 24px; }
  `],
})
export class SimulationChartComponent implements OnChanges {
  @Input() winProbability: number | null = null;

  chartData: ChartConfiguration<'doughnut'>['data'] = {
    labels: ['Win', 'Loss'],
    datasets: [{ data: [50, 50], backgroundColor: ['#4caf50', '#f44336'] }],
  };

  chartOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    cutout: '70%',
    plugins: {
      legend: { display: false },
    },
  };

  ngOnChanges(): void {
    if (this.winProbability != null) {
      const win = this.winProbability * 100;
      this.chartData = {
        labels: ['Win', 'Loss'],
        datasets: [
          {
            data: [win, 100 - win],
            backgroundColor: ['#4caf50', '#f44336'],
          },
        ],
      };
    }
  }
}
