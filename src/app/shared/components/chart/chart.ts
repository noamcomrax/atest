import { Component, computed, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';

@Component({
  selector: 'app-chart',
  standalone: true,
  imports: [
    CommonModule,
    BaseChartDirective,
  ],
  templateUrl: './chart.html',
  styleUrl: './chart.scss'
})
export class Chart {
  points = input<number[]>([]);
  labels = input<string[]>([]);
  color = input<string>("");

  public lineChartData = computed<ChartConfiguration<'line'>['data']>(() => ({
    labels: this.labels(),
    datasets: [
      {
        data: this.points(),
        borderColor: this.color(),
        backgroundColor: 'rgba(30,136,229,0.1)',
        pointBackgroundColor: this.color(),
        tension: 0.3,
      }
    ]
  }));

  public lineChartOptions = computed<ChartConfiguration<'line'>['options']>(() => ({
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      y: { beginAtZero: true },
    }
  }));
}
