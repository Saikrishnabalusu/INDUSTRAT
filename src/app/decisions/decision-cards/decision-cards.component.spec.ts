import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DecisionCardsComponent } from './decision-cards.component';

describe('DecisionCardsComponent', () => {
  let component: DecisionCardsComponent;
  let fixture: ComponentFixture<DecisionCardsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DecisionCardsComponent]
    });
    fixture = TestBed.createComponent(DecisionCardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
