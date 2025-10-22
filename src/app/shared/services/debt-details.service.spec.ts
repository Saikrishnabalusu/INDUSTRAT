import { TestBed } from '@angular/core/testing';

import { DebtDetailsService } from './debt-details.service';

describe('DebtDetailsService', () => {
  let service: DebtDetailsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DebtDetailsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
