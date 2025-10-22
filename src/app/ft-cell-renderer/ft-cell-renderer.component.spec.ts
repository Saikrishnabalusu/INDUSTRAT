import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FtCellRendererComponent } from './ft-cell-renderer.component';

describe('FtCellRendererComponent', () => {
  let component: FtCellRendererComponent;
  let fixture: ComponentFixture<FtCellRendererComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FtCellRendererComponent]
    });
    fixture = TestBed.createComponent(FtCellRendererComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
