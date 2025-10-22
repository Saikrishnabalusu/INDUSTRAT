import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarketResearchReportsComponent } from './market-research-reports.component';

describe('MarketResearchReportsComponent', () => {
  let component: MarketResearchReportsComponent;
  let fixture: ComponentFixture<MarketResearchReportsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MarketResearchReportsComponent]
    });
    fixture = TestBed.createComponent(MarketResearchReportsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
