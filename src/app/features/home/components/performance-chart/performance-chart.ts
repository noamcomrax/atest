import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Chart } from "../../../../shared/components/chart/chart";
import { PerformanceChartService } from '../../services/performance-chart/performance-chart';
import { PerformanceChartMonthType } from '../../../../types/charts.type';

@Component({
  selector: 'app-performance-chart',
  imports: [CommonModule, Chart],
  templateUrl: './performance-chart.html',
  styleUrl: './performance-chart.scss'
})
export class PerformanceChart {
  selectedMonthKey = signal<string>('currentMonth');
  
  performanceCharts = inject(PerformanceChartService).getPerformanceChart();

  selectedMonth = computed<PerformanceChartMonthType>(() => this.performanceCharts[this.selectedMonthKey()]);

  onClickMonth(month: string) {
    this.selectedMonthKey.set(month);
  }
}
