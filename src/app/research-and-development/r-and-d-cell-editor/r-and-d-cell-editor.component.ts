import {AfterViewInit, Component, ViewChild, ViewContainerRef} from '@angular/core';
import {ICellEditorAngularComp} from "ag-grid-angular";
import {ICellEditorParams} from "ag-grid-community";
import {PMGridValidationData} from "../../shared/interfaces/pm-grid-validation-data";
import {Grids} from "../../shared/enums/grids";
import {RAndDValidationData} from "../../shared/interfaces/r-and-d-validation-data";
import {RAndDGridValidationService} from "../../shared/services/validation/r-and-d-grid-validation.service";
import {GridValidationService} from "../../shared/services/validation/grid-validation.service";
import {
  DEFAULT_PRODUCT_VALUES,
  KOREX_PRODUCT_VALUES,
  LOMEX_PRODUCT_VALUES
} from "../../shared/constants/r-and-d-grid-validation-data";

@Component({
  selector: 'app-r-and-d-cell-editor',
  templateUrl: './r-and-d-cell-editor.component.html',
  styleUrls: ['./r-and-d-cell-editor.component.css']
})
export class RAndDCellEditorComponent implements ICellEditorAngularComp, AfterViewInit{

  public params!: any;
  public valueAfterEdit!: any;
  private valueBeforeEdit: any;

  @ViewChild('rAndDInput', { read: ViewContainerRef }) public input!: ViewContainerRef;

  constructor(public rAndDValidation: RAndDGridValidationService,
              public gridValidation: GridValidationService) {
  }

  ngAfterViewInit(): void {
    // focus on the input
    setTimeout(() => this.input.element.nativeElement.focus());
  }

  agInit(params: ICellEditorParams): void {
    this.params = params;
    this.valueAfterEdit = this.params.value;
    this.valueBeforeEdit = this.params.value;
  }

  getValue(): any {
    if(typeof this.valueBeforeEdit === "string") {
      return this.valueAfterEdit
    }
    if(typeof this.valueBeforeEdit ===  'number' || typeof this.valueBeforeEdit ===  'undefined' ) {
      if(this.valueAfterEdit === "" || this.valueAfterEdit === undefined) {
        return undefined;
      }
      return +this.valueAfterEdit; // converts the string to number
    }
    return this.valueAfterEdit
  }

  isCancelBeforeStart() {
    return false;
  }

  isCancelAfterEnd() {
    let isCellDataValid = this.isDataValid()
    this.setColumnHeaderData();
    return !isCellDataValid
  }

  private setColumnHeaderData() {
    if (this.params.column.getColId() == "specification_code") {
      this.setHeaderDataBasedOnSpecCode();
    }

    if (this.params.column.getColId() == "technology_code") {
      this.setHeaderDataBasedOnTechCode();
    }
  }

  private setHeaderDataBasedOnTechCode() {
    if (this.valueAfterEdit >= 1 && this.valueAfterEdit <= 4) {
      this.gridValidation.emitRAndDColumnHeaderNames(KOREX_PRODUCT_VALUES)
    } else if (this.valueAfterEdit >= 1 && this.valueAfterEdit <= 4) {
      this.gridValidation.emitRAndDColumnHeaderNames(LOMEX_PRODUCT_VALUES)
    } else {
      this.gridValidation.emitRAndDColumnHeaderNames(DEFAULT_PRODUCT_VALUES)
    }
  }

  private setHeaderDataBasedOnSpecCode() {
    if (this.valueAfterEdit[1] == 'K') {
      this.gridValidation.emitRAndDColumnHeaderNames(KOREX_PRODUCT_VALUES)
    } else if (this.valueAfterEdit[1] == 'L') {
      this.gridValidation.emitRAndDColumnHeaderNames(LOMEX_PRODUCT_VALUES)
    } else {
      this.gridValidation.emitRAndDColumnHeaderNames(DEFAULT_PRODUCT_VALUES)
    }
  }

  private isDataValid(): boolean {
    // checks for the data in the cell and executes below code if there is data
    if(this.valueAfterEdit !== this.valueBeforeEdit && this.valueAfterEdit) {
      // creating the object for validation data
      const data: RAndDValidationData = {
        gridName: Grids.RESEARCH_AND_DEVELOPMENT,
        columnName: this.params.column.getColId(),
        value: this.valueAfterEdit,
        rowIndex: this.params.rowIndex,
        params: this.params
      }
      const isDataValid = this.rAndDValidation.isValid(data) // checks for cell data validation
      if(!isDataValid) { // if data invalid, shows popup
        this.gridValidation.gridValidationError = this.rAndDValidation.gridValidationError
        this.gridValidation.error = true
      }
      // returns the boolean to keep the data in cell or to remove it. If true, the edit is cancelled
      return isDataValid;
    }
    // default return true if there is no data in cell
    return true
  }
}
