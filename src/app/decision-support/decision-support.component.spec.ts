import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DecisionSupportComponent } from './decision-support.component';

describe('DecisionSupportComponent', () => {
  let component: DecisionSupportComponent;
  let fixture: ComponentFixture<DecisionSupportComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DecisionSupportComponent]
    });
    fixture = TestBed.createComponent(DecisionSupportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
