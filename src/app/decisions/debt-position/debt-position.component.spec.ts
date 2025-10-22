import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DebtPositionComponent } from './debt-position.component';

describe('DebtPositionComponent', () => {
  let component: DebtPositionComponent;
  let fixture: ComponentFixture<DebtPositionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DebtPositionComponent]
    });
    fixture = TestBed.createComponent(DebtPositionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
