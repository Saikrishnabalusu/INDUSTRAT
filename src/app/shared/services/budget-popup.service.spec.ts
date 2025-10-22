import { TestBed } from '@angular/core/testing';

import { BudgetPopupService } from './budget-popup.service';

describe('BudgetPopupService', () => {
  let service: BudgetPopupService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BudgetPopupService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
