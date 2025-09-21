import { Injectable } from '@angular/core';
import { PerformanceChartMonthType } from '../../../../types/charts.type';

@Injectable({
  providedIn: 'root'
})
export class PerformanceChartService {
  protected performanceChartMonths: { [key: string]: PerformanceChartMonthType } = {
    currentMonth: {
      value: 2650,
      points: [200, 750, 650, 1200, 1000, 1380],
      labels: new Array(6).fill(''),
      color: "#0073e6",
      text: "חודש נוכחי",
    },
    prevMonth: {
      value: 2520,
      points: [540, 1000, 320, 50, 740, 600],
      labels: new Array(6).fill(''),
      color: "orange",
      text: "חודש קודם",
    },
  }

  getPerformanceChart() {
    return this.performanceChartMonths;
  }
}
