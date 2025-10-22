import { Component } from '@angular/core';
import { AfterViewInit, ViewChild, ViewContainerRef } from '@angular/core';
import { ICellEditorAngularComp } from 'ag-grid-angular';
import { ICellEditorParams } from 'ag-grid-community';

@Component({
  selector: 'app-ft-cell-editor',
  templateUrl: './ft-cell-editor.component.html',
  styleUrls: ['./ft-cell-editor.component.css'],
})
export class FTCellEditorComponent
  implements ICellEditorAngularComp, AfterViewInit
{
  public params!: any;
  public editedValue!: any;
  public originalValue!: any;
  private columnDataType!: string;
  private currentEditingCell!: any;

  @ViewChild('input', { read: ViewContainerRef })
  public input!: ViewContainerRef;

  constructor() {}

  ngAfterViewInit() {
    // focus on the input
    setTimeout(() => this.input.element.nativeElement.focus());
  }

  agInit(params: ICellEditorParams): void {
    this.params = params;
    this.editedValue = this.params.value;
    this.originalValue = this.params.value;
    this.columnDataType = this.params.column.getColDef().type;
  }

  // the final value to send to the grid, on completion of editing
  getValue() {
    if (typeof this.originalValue === 'string') {
      return this.editedValue;
    }
    if (
      typeof this.originalValue === 'number' ||
      typeof this.originalValue === 'undefined'
    ) {
      if (this.editedValue === '' || this.editedValue === undefined) {
        return undefined;
      }
      return +this.editedValue; // converts the string to number
    }
    return this.editedValue;
  }

  // Gets called once before editing starts, to give editor a chance to
  // cancel the editing before it even starts.
  isCancelBeforeStart() {
    return false;
  }

  // Gets called once when editing is finished (e.g. if Enter is pressed).
  // If you return true, then the result of the edit will be ignored.
  isCancelAfterEnd() {
    return !this.isDataValid();
  }

  private isDataValid(): boolean {
    // checks for the data in the cell and executes below code if there is data
    if (this.editedValue !== this.originalValue && this.editedValue) {
    }
    // default return true if there is no data in cell
    return true;
  }
}
