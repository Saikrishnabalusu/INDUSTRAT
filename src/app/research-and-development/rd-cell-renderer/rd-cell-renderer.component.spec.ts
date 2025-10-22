import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RdCellRendererComponent } from './rd-cell-renderer.component';

describe('RdCellRendererComponent', () => {
  let component: RdCellRendererComponent;
  let fixture: ComponentFixture<RdCellRendererComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RdCellRendererComponent]
    });
    fixture = TestBed.createComponent(RdCellRendererComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
