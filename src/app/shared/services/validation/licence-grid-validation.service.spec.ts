import { TestBed } from '@angular/core/testing';

import { LicenceGridValidationService } from './licence-grid-validation.service';

describe('LicenceGridValidationService', () => {
  let service: LicenceGridValidationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LicenceGridValidationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
