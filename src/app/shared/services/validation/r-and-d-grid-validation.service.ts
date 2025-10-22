import {Injectable} from '@angular/core';
import {RAndDValidationData} from "../../interfaces/r-and-d-validation-data";
import {RAndDColumnType} from "../../enums/r-and-d-column-type";
import {FirmDetailsService} from "../firm-details-service";
import {DecisionsDataService} from "../decisions-data.service";
import {GridValidationError} from "./GridValidation";
import {DEFAULT_PRODUCT_VALUES, ProductType, RAndDColumnHeaderData} from "../../constants/r-and-d-grid-validation-data";
import {GridValidationService} from "./grid-validation.service";

@Injectable({
  providedIn: 'root'
})
export class RAndDGridValidationService {

  private _gridValidationError!: GridValidationError;
  private _gridColumnsHeaderData: RAndDColumnHeaderData = DEFAULT_PRODUCT_VALUES

  constructor(
    private firmDetails : FirmDetailsService,
    private decisionsData : DecisionsDataService,
    private gridValidationService: GridValidationService
  ) {

  }

  get gridValidationError(): GridValidationError {
    return this._gridValidationError;
  }

  set gridValidationError(value: GridValidationError) {
    this._gridValidationError = value;
  }

  get gridColumnsHeaderData(): RAndDColumnHeaderData {
    return this._gridColumnsHeaderData;
  }

  set gridColumnsHeaderData(value: RAndDColumnHeaderData) {
    this._gridColumnsHeaderData = value;
  }

  isValid(data: RAndDValidationData): boolean {
    const validationFunction = this.validationFunctions[data.columnName];
    if (validationFunction) {
      return validationFunction(data);
    }
    return false;
  }

  private validationFunctions: { [key: string] : (data: RAndDValidationData) => boolean } = {
    [RAndDColumnType.SPECIFICATION_CODE]: this.isSpecCodeValid.bind(this),
    [RAndDColumnType.TECHNOLOGY_CODE]: this.isTechnologyCodeValid.bind(this),
    [RAndDColumnType.BUDGET]: this.isBudgetValid.bind(this),
    [RAndDColumnType.FIRST_PHYSICAL_CHARACTER]: this.isFirstPhysicalCharacterValid.bind(this),
    [RAndDColumnType.SECOND_PHYSICAL_CHARACTER]: this.isSecondPhysicalCharacterValid.bind(this),
    [RAndDColumnType.THIRD_PHYSICAL_CHARACTER]: this.isThirdPhysicalCharacterValid.bind(this),
    [RAndDColumnType.FOURTH_PHYSICAL_CHARACTER]: this.isFourthPhysicalCharacterValid.bind(this),
    [RAndDColumnType.BASE_COST]: this.isBaseCostValid.bind(this)
  }

  private isSpecCodeValid(data: RAndDValidationData): boolean{
    const cellValue = String(data.value);
    const isValidStructure = this.firmDetails.firmDevelopmentSpecCodeStructure.test(cellValue);
    if (!isValidStructure) {
      this.checkPattern(data)
      return false;
    }
    if(this.isSpecCodeAlreadyExists(cellValue)) {
      this.gridValidationError = {
        gridName: data.gridName,
        errorMessage: `Spec code "${cellValue}" already exists`,
      };
      this.gridValidationService.gridValidationError = this.gridValidationError
      this.gridValidationService.error = true
      return false;
    }
    return true;
  }

  private checkPattern(data: RAndDValidationData){
    const cellValue = String(data.value);
    if (!/^P/.test(cellValue[0])) {
      this.gridValidationError = {
        gridName: data.gridName,
        errorMessage: `First letter must be P`,
      };
    } else if (!/^[KL]/.test(cellValue[1])) {
      this.gridValidationError = {
        gridName: data.gridName,
        errorMessage: `Second letter must be either K or L`,
      };
    }else if(cellValue[2] !== String(this.firmDetails.firmLetter) ) {
      this.gridValidationError = {
        gridName: data.gridName,
        errorMessage: `Third letter must be ${String(this.firmDetails.firmLetter)}`,
      };
    }else if (!/^[0-9]{1,2}$|^[0-9][0-9]$/.test(cellValue.substring(3))) {
      this.gridValidationError = {
        gridName: data.gridName,
        errorMessage: `The last two letters must be in range of 00-99"`,
      };
    }
    this.gridValidationService.gridValidationError = this.gridValidationError
    this.gridValidationService.error = true
  }

  private isTechnologyCodeValid(data: RAndDValidationData): boolean {
    if(this.gridColumnsHeaderData.productTye == ProductType.DEFAULT) {
      return this.isInRange(data, 1, 5)
    }else if(this.gridColumnsHeaderData.productTye == ProductType.KOREX) {
      return this.isInRange(data, 1, 4)
    }else if(this.gridColumnsHeaderData.productTye == ProductType.LOMEX) {
      return this.isInRange(data, 5, 5)
    }
    return this.isInRange(data, 1, 5)
  }

  private isBudgetValid(data: RAndDValidationData): boolean{
    return this.isInRange(data, 0, 10000)
  }

  private isFirstPhysicalCharacterValid(data: RAndDValidationData): boolean {
    return this.isInRange(data, this.gridColumnsHeaderData.firstPhysicalCharacterMinimumValue, this.gridColumnsHeaderData.firstPhysicalCharacterMaximumValue)
  }

  private isSecondPhysicalCharacterValid(data: RAndDValidationData): boolean{
    return this.isInRange(data, this.gridColumnsHeaderData.secondPhysicalCharacterMinimumValue, this.gridColumnsHeaderData.secondPhysicalCharacterMaximumValue)
  }

  private isThirdPhysicalCharacterValid(data: RAndDValidationData): boolean {
    return this.isInRange(data, this.gridColumnsHeaderData.thirdPhysicalCharacterMinimumValue, this.gridColumnsHeaderData.thirdPhysicalCharacterMaximumValue)
  }

  private isFourthPhysicalCharacterValid(data: RAndDValidationData): boolean{
    return this.isInRange(data, this.gridColumnsHeaderData.fourthPhysicalCharacterMinimumValue, this.gridColumnsHeaderData.fourthPhysicalCharacterMaximumValue)
  }

  private isBaseCostValid(data: RAndDValidationData): boolean {
    return this.isInRange(data, 5, 1000)
  }

  private isInRange(data: RAndDValidationData, minValue: number, maxValue: number): boolean {
    if(+data.value >= minValue && +data.value <= maxValue) {
      return true
    }
    this.gridValidationError = {
      gridName: data.gridName,
      errorMessage: `${data.value} is not in the range of ${minValue} - ${maxValue}`,
    };
    this.gridValidationService.gridValidationError = this.gridValidationError
    this.gridValidationService.error = true
    return false;
  }

  private isSpecCodeAlreadyExists(specCode: string): boolean {
    return this.decisionsData.researchAndDevelopmentDetails.development_details.some(devDetail => devDetail.specification_code === specCode);
  }
}
