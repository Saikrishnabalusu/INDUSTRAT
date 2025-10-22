import { TestBed } from '@angular/core/testing';

import { PmGridValidationService } from './pm-grid-validation.service';

describe('PmGridValidationService', () => {
  let service: PmGridValidationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PmGridValidationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
