import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PmCellRendererComponent } from './pm-cell-renderer.component';

describe('PmCellRendererComponent', () => {
  let component: PmCellRendererComponent;
  let fixture: ComponentFixture<PmCellRendererComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PmCellRendererComponent]
    });
    fixture = TestBed.createComponent(PmCellRendererComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
