import { TestBed } from '@angular/core/testing';

import { PerformanceChart } from './performance-chart';

describe('PerformanceChart', () => {
  let service: PerformanceChart;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PerformanceChart);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
