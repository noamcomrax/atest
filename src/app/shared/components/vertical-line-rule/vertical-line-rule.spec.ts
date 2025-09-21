import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerticalLineRule } from './vertical-line-rule';

describe('VerticalLineRule', () => {
  let component: VerticalLineRule;
  let fixture: ComponentFixture<VerticalLineRule>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VerticalLineRule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VerticalLineRule);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
