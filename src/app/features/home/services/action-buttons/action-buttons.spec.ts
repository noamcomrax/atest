import { TestBed } from '@angular/core/testing';

import { ActionButtons } from './action-buttons';

describe('ActionButtons', () => {
  let service: ActionButtons;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ActionButtons);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
