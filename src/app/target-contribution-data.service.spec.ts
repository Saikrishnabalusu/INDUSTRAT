import { TestBed } from '@angular/core/testing';

import { TargetContributionDataService } from './shared/services/target-contribution-data.service';

describe('TargetContributionDataService', () => {
  let service: TargetContributionDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TargetContributionDataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
