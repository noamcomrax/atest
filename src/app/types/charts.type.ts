export interface PerformanceChartMonthType {
    value: number;
    points: number[];
    labels: string[];
    color: string;
    text: string;
}

export interface PerformanceChartType {
    prevMonth: PerformanceChartMonthType;
    currentMonth: PerformanceChartMonthType;
}