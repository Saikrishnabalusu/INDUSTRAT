import { TestBed } from '@angular/core/testing';

import { GridValidationService } from './grid-validation.service';

describe('GridValidationService', () => {
  let service: GridValidationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GridValidationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
