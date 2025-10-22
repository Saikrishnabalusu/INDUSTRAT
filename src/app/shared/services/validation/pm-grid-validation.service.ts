import { Injectable } from '@angular/core';
import { GridValidationError} from "./GridValidation";
import {PMColumnType} from "../../enums/pm-column-type";
import {FirmDetailsService} from "../firm-details-service";
import {PMGridValidationData} from "../../interfaces/pm-grid-validation-data";
import {DecisionsDataService} from "../decisions-data.service";
import {ProductDetails} from "../../interfaces/product-details";
import {FirmNumber} from "../../enums/firm-number";

@Injectable({
  providedIn: 'root'
})

export class PmGridValidationService {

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
   * To map column names to their corresponding validation functions
   * @private
   */
  private validationFunctions: { [key: string]: (data: PMGridValidationData) => boolean } = {
    [PMColumnType.NAME]: this.isProductNameValid.bind(this),
    [PMColumnType.SPECIFICATION_CODE]: this.isSpecificationCodeValid.bind(this),
    [PMColumnType.PRODUCTION]: this.isProductionCountValid.bind(this),
    [PMColumnType.LIST_PRICE]: this.isListPriceValid.bind(this),
    [PMColumnType.MAXIMUM_PRICE_DISCOUNT]: this.isMaxPriceDiscountValid.bind(this),
    [PMColumnType.SALES_COMMISSION]: this.isSalesCommissionValid.bind(this),
    [PMColumnType.PROMOTION_COST]: this.isPromotionsCostValid.bind(this),
    [PMColumnType.ADVERTISING_COST]: this.isAdvertisementCostValid.bind(this),
    [PMColumnType.TECHNICAL_SUPPORT]: this.isTechnicalSupportValid.bind(this),
  };

  /**
   *
   * @param data - for validating the cell data
   * @Description: This method validates the data in the cell based on column
   */
  isValid(data: PMGridValidationData): boolean {
    const validationFunction = this.validationFunctions[data.columnName];
    if (validationFunction) {
      return validationFunction(data);
    }
    return false;
  }

  /**
   * @Private
   * @param data - for validating the cell data
   * @Description: This method is used to check for the cell data in
   * "NAME" (Product Name) column according the firm naming convention
   */
  private isProductNameValid(data: PMGridValidationData) {
    const cellValue = String(data.value);
    const isValidStructure = this.firmDetails.firmProductNameStructure.test(cellValue);
    if (!isValidStructure) {
      // this.gridValidationError = {
      //   gridName: data.gridName,
      //   errorMessage: `Product name "${cellValue}" does not follow the FIRM ${this.firmDetails.firmNumber} naming structure`,
      // };
      this.checkPattern(data)
      return false;
    }
    if (this.isProductAlreadyExists(cellValue)) {
      this.gridValidationError = {
        gridName: data.gridName,
        errorMessage: `Product name "${cellValue}" already exists`,
      };
      return false;
    }
    return true;
  }

  checkPattern(data: PMGridValidationData){
    const cellValue = String(data.value);
    if (!/^[KL]/.test(cellValue[0])) {
      this.gridValidationError = {
        gridName: data.gridName,
        errorMessage: `First letter must be K or L`,
      };
    } else if(cellValue[1] !== String(this.firmDetails.firmLetter) ) {
      this.gridValidationError = {
        gridName: data.gridName,
        errorMessage: `Second letter must be ${String(this.firmDetails.firmLetter)}`,
      };
    }else if (!/^[A-Z]{2}$/.test(cellValue.substring(2))) {
      this.gridValidationError = {
        gridName: data.gridName,
        errorMessage: `The last two letters must be from A to Z."`,
      };
    }
  }

  /**
   * @Private
   * @param productName - for checking the duplicate product name in the products table
   * @Description: This method is used to check for the duplicate product name
   */
  private isProductAlreadyExists(productName: string): boolean {
    return this.decisionsData.products.some(product => product.name === productName);
  }

  /**
   * @param data: for validating the cell data
   * @private
   */
  private isSpecificationCodeValid(data: PMGridValidationData): boolean {

    return true
  }

  /**
   * @param data: for validating the cell data
   * @private
   */
  private isProductionCountValid(data: PMGridValidationData) : boolean {
    return this.isInRange(data, 0, 10000)
  }

  /**
   * @param data: for validating the cell data
   * @private
   */
  private isListPriceValid(data: PMGridValidationData) : boolean {
    return this.isInRange(data, 50, 1000)
  }

  /**
   * @param data: for validating the cell data
   * @private
   */
  private isMaxPriceDiscountValid(data: PMGridValidationData) : boolean {
    return this.isInRange(data, 0, 20)
  }

  /**
   * @param data: for validating the cell data
   * @private
   */
  private isSalesCommissionValid(data: PMGridValidationData) : boolean {
    return this.isInRange(data, 0, 20)
  }

  /**
   * @param data: for validating the cell data
   * @private
   */
  private isPromotionsCostValid(data: PMGridValidationData) : boolean {
    return this.isInRange(data, 0, 100000)
  }

  /**
   * @param data: for validating the cell data
   * @private
   */
  private isAdvertisementCostValid(data: PMGridValidationData) : boolean {
    return this.isInRange(data, 0, 100000)
  }

  /**
   * @param data: for validating the cell data
   * @private
   * Used to verify if the total technical support percentage is 100
   */
  private isTechnicalSupportValid(data: PMGridValidationData) : boolean {
    // Technical support validation check is written in pm-grid validation service
    return true
  }

  private isInRange(data: PMGridValidationData, minValue: number, maxValue: number): boolean {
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
