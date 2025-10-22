import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FTCellEditorComponent } from './ft-cell-editor.component';

describe('FTCellEditorComponent', () => {
  let component: FTCellEditorComponent;
  let fixture: ComponentFixture<FTCellEditorComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FTCellEditorComponent]
    });
    fixture = TestBed.createComponent(FTCellEditorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
