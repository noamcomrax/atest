import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContentWithHeader } from './content-with-header';

describe('ContentWithHeader', () => {
  let component: ContentWithHeader;
  let fixture: ComponentFixture<ContentWithHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContentWithHeader]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContentWithHeader);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
