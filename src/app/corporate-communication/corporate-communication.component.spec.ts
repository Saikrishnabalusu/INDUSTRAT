import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CorporateCommunicationComponent } from './corporate-communication.component';

describe('CorporateCommunicationComponent', () => {
  let component: CorporateCommunicationComponent;
  let fixture: ComponentFixture<CorporateCommunicationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CorporateCommunicationComponent]
    });
    fixture = TestBed.createComponent(CorporateCommunicationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
