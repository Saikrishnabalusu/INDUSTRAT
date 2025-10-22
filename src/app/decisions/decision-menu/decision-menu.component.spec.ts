import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DecisionMenuComponent } from './decision-menu.component';

describe('DecisionMenuComponent', () => {
  let component: DecisionMenuComponent;
  let fixture: ComponentFixture<DecisionMenuComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DecisionMenuComponent]
    });
    fixture = TestBed.createComponent(DecisionMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
