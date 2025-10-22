import { Injectable } from '@angular/core';
import {GridValidationError} from "./GridValidation";
import {FirmDetailsService} from "../firm-details-service";
import {DecisionsDataService} from "../decisions-data.service";
import {PMGridValidationData} from "../../interfaces/pm-grid-validation-data";
import {PMColumnType} from "../../enums/pm-column-type";
import {LicenceGridColumnType} from "../../enums/LicenceGridColumnType";
import {LicenceGridValidationData} from "../../interfaces/licence-grid-validation-data";
import {PREV_PROJECTS_FIRM_1, PREV_PROJECTS_FIRM_2} from "../../interfaces/project-details";

@Injectable({
  providedIn: 'root'
})
export class LicenceGridValidationService {

  private _gridValidationError!: GridValidationError;

  constructor(
    private firmDetails : FirmDetailsService,
    private decisionsData : DecisionsDataService
  ) {

  }

  get gridValidationError(): GridValidationError {
    return this._gridValidationError;
  }

  set gridValidationError(value: GridValidationError) {
    this._gridValidationError = value;
  }

  /**
   *
   * @param data - for validating the cell data
   * @Description: This method validates the data in the cell based on column
   */
  isValid(data: LicenceGridValidationData): boolean {
    const validationFunction = this.validationFunctions[data.columnName];
    if (validationFunction) {
      return validationFunction(data);
    }
    return false;
  }

  /**
   * To map column names to their corresponding validation functions
   * @private
   */
  private validationFunctions: { [key: string]: (data: LicenceGridValidationData) => boolean } = {
    [LicenceGridColumnType.PROJECT_NAME]: this.isProjectNameValid.bind(this),
    [LicenceGridColumnType.FIRM_NUMBER]: this.isFirmNumberValid.bind(this),
    [LicenceGridColumnType.MINIMUM_FEES]: this.isMinimumFeesValid.bind(this),
    [LicenceGridColumnType.PERCENTAGE]: this.IsPercentageValid.bind(this)
  };

  private isProjectNameValid(data: LicenceGridValidationData): boolean {
    if(this.firmDetails.firmNumber == 1) {
      if(data.value in PREV_PROJECTS_FIRM_1){
        return true
      }
    }
    if(this.firmDetails.firmNumber == 2) {
      if(data.value in PREV_PROJECTS_FIRM_2){
        return true
      }
    }
    this.gridValidationError = {
      gridName: data.gridName,
      errorMessage: `Project name ${data.value} is invalid`,
    };
    return false;
  }

  private isFirmNumberValid(data: LicenceGridValidationData): boolean {
    if(data.value == this.firmDetails.firmNumber) {
      this.gridValidationError = {
        gridName: data.gridName,
        errorMessage: `Firm number cannot be equal to ${this.firmDetails.firmNumber}`,
      };
      return false;
    }
    if(data.value < 1 || data.value > 5) {
      this.gridValidationError = {
        gridName: data.gridName,
        errorMessage: `Firm number ${data.value} is not in the range of 1 - 5`,
      };
      return false;
    }
    return true;
  }

  private isMinimumFeesValid(data: LicenceGridValidationData): boolean {
    return this.isInRange(data, 0, 100000);
  }

  private IsPercentageValid(data: LicenceGridValidationData): boolean {
    return this.isInRange(data, 0, 100);
  }

  private isInRange(data: LicenceGridValidationData, minValue: number, maxValue: number): boolean {
    if(+data.value >= minValue && +data.value <= maxValue) {
      return true
    }
    this.gridValidationError = {
      gridName: data.gridName,
      errorMessage: `${data.value} is not in the range of ${minValue} - ${maxValue}`,
    };
    return false;
  }

}
