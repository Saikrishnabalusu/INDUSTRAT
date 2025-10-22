import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpecCodeEditorComponent } from './spec-code-editor.component';

describe('SpecCodeEditorComponent', () => {
  let component: SpecCodeEditorComponent;
  let fixture: ComponentFixture<SpecCodeEditorComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SpecCodeEditorComponent]
    });
    fixture = TestBed.createComponent(SpecCodeEditorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
