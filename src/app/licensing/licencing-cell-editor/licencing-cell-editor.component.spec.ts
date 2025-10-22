import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LicencingCellEditorComponent } from './licencing-cell-editor.component';

describe('LicencingCellEditorComponent', () => {
  let component: LicencingCellEditorComponent;
  let fixture: ComponentFixture<LicencingCellEditorComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LicencingCellEditorComponent]
    });
    fixture = TestBed.createComponent(LicencingCellEditorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
