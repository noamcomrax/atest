import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BannerBadge } from './banner-badge';

describe('BannerBadge', () => {
  let component: BannerBadge;
  let fixture: ComponentFixture<BannerBadge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BannerBadge]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BannerBadge);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
