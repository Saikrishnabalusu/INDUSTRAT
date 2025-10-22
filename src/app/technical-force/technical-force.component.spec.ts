import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TechnicalForceComponent } from './technical-force.component';

describe('TechnicalForceComponent', () => {
  let component: TechnicalForceComponent;
  let fixture: ComponentFixture<TechnicalForceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TechnicalForceComponent]
    });
    fixture = TestBed.createComponent(TechnicalForceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
