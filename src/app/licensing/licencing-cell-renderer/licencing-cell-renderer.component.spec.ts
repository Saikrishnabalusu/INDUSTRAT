import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LicencingCellRendererComponent } from './licencing-cell-renderer.component';

describe('LicencingCellRendererComponent', () => {
  let component: LicencingCellRendererComponent;
  let fixture: ComponentFixture<LicencingCellRendererComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LicencingCellRendererComponent]
    });
    fixture = TestBed.createComponent(LicencingCellRendererComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
