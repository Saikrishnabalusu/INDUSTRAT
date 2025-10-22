import {AfterViewInit, Component, ViewChild, ViewContainerRef} from '@angular/core';
import {ICellEditorAngularComp} from "ag-grid-angular";
import {ICellEditorParams} from "ag-grid-community";
import {PmGridValidationService} from "../../shared/services/validation/pm-grid-validation.service";
import {GridValidationService} from "../../shared/services/validation/grid-validation.service";
import {LicenceGridValidationService} from "../../shared/services/validation/licence-grid-validation.service";
import {PMGridValidationData} from "../../shared/interfaces/pm-grid-validation-data";
import {Grids} from "../../shared/enums/grids";
import {LicenceGridValidationData} from "../../shared/interfaces/licence-grid-validation-data";

@Component({
  selector: 'app-licencing-cell-editor',
  templateUrl: './licencing-cell-editor.component.html',
  styleUrls: ['./licencing-cell-editor.component.css']
})


export class LicencingCellEditorComponent implements ICellEditorAngularComp, AfterViewInit {

  @ViewChild('licencing_input', { read: ViewContainerRef }) public input!: ViewContainerRef;

  public params!: any
  public editedValue!: any;
  public originalValue!: any

  constructor(private validation: LicenceGridValidationService, private gridValidationService: GridValidationService) {
  }

  agInit(params: ICellEditorParams): void {
    this.params = params
    this.editedValue = this.params.value;
    this.originalValue = this.params.value;
  }

  getValue(): any {
    if(typeof this.originalValue === "string") {
      return this.editedValue
    }
    if(typeof this.originalValue ===  'number' || typeof this.originalValue ===  'undefined' ) {
      if(this.editedValue === "" || this.editedValue === undefined) {
        return undefined;
      }
      return +this.editedValue; // converts the string to number
    }
    return this.editedValue
  }

  // Gets called once before editing starts, to give editor a chance to
  // cancel the editing before it even starts.
  isCancelBeforeStart() {
    return false;
  }

  // Gets called once when editing is finished (e.g. if Enter is pressed).
  // If you return true, then the result of the edit will be ignored.
  isCancelAfterEnd() {
    return !this.isDataValid()
  }

  ngAfterViewInit(): void {
    setTimeout(() => this.input.element.nativeElement.focus());
  }

  private isDataValid() {
    // checks for the data in the cell and executes below code if there is data
    if(this.editedValue !== this.originalValue && this.editedValue) {
      // creating the object for validation data
      const data: LicenceGridValidationData = {
        gridName: Grids.LICENSING,
        columnName: this.params.column.getColId(),
        value: this.editedValue,
        rowIndex: this.params.rowIndex
      }
      const isDataValid = this.validation.isValid(data) // checks for cell data validation
      if(!isDataValid) { // if data invalid, shows popup
        this.gridValidationService.gridValidationError = this.validation.gridValidationError
        this.gridValidationService.error = true
      }
      // returns the boolean to keep the data in cell or to remove it. If true, the edit is cancelled
      return isDataValid;
    }
    // default return true if there is no data in cell
    return true
  }

}
