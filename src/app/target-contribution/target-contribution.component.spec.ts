import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TargetContributionComponent } from './target-contribution.component';

describe('TargetContributionComponent', () => {
  let component: TargetContributionComponent;
  let fixture: ComponentFixture<TargetContributionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TargetContributionComponent]
    });
    fixture = TestBed.createComponent(TargetContributionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
