import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExtraMarketResearchReportsComponent } from './extra-market-research-reports.component';

describe('ExtraMarketResearchReportsComponent', () => {
  let component: ExtraMarketResearchReportsComponent;
  let fixture: ComponentFixture<ExtraMarketResearchReportsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ExtraMarketResearchReportsComponent]
    });
    fixture = TestBed.createComponent(ExtraMarketResearchReportsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
