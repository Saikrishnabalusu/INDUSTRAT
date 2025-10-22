import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RAndDCellEditorComponent } from './r-and-d-cell-editor.component';

describe('RAndDCellEditorComponent', () => {
  let component: RAndDCellEditorComponent;
  let fixture: ComponentFixture<RAndDCellEditorComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RAndDCellEditorComponent]
    });
    fixture = TestBed.createComponent(RAndDCellEditorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
