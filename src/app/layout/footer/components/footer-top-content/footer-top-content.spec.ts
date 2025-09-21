import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FooterTopContent } from './footer-top-content';

describe('FooterTopContent', () => {
  let component: FooterTopContent;
  let fixture: ComponentFixture<FooterTopContent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FooterTopContent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FooterTopContent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
