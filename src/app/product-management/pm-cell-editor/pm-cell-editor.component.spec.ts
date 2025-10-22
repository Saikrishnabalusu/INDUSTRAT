import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PmCellEditorComponent } from './pm-cell-editor.component';

describe('PmCellEditorComponent', () => {
  let component: PmCellEditorComponent;
  let fixture: ComponentFixture<PmCellEditorComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PmCellEditorComponent]
    });
    fixture = TestBed.createComponent(PmCellEditorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
