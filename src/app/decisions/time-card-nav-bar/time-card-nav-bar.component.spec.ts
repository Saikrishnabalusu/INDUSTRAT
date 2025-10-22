import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimeCardNavBarComponent } from './time-card-nav-bar.component';

describe('TimeCardNavBarComponent', () => {
  let component: TimeCardNavBarComponent;
  let fixture: ComponentFixture<TimeCardNavBarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TimeCardNavBarComponent]
    });
    fixture = TestBed.createComponent(TimeCardNavBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
