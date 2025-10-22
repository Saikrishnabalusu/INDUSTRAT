import {EventEmitter, Injectable} from '@angular/core';
import {EMPTY_PRODUCT, ProductDetails} from "../../interfaces/product-details";
import {DecisionsDataService} from "../decisions-data.service";
import {GridValidationError} from "../../interfaces/grid-validation-error";
import {BehaviorSubject, Observable} from "rxjs";
import {NavigationItem} from "../../interfaces/navigation-item";

@Injectable({
  providedIn: 'root'
})
export class GridValidationService {

  private _gridValidationError!: GridValidationError

  private _error: boolean = false

  componentValidations: { [key: string]: boolean } = {};

  validationEvent: EventEmitter<void> = new EventEmitter<void>();

  productManagementGridValidationEvent: EventEmitter<void> = new EventEmitter<void>();

  rAndDGridValidationEvent: EventEmitter<void> = new EventEmitter<void>();

  rAndDColumnsHeadersEvent: EventEmitter<void> = new EventEmitter<void>();

  salesForceValidationEvent: EventEmitter<void> = new EventEmitter<void>();

  corporateCommunicationsValidationEvent: EventEmitter<void> = new EventEmitter<void>();

  licencingGridValidationEvent: EventEmitter<void> = new EventEmitter<void>();

  technicalForceValidationEvent: EventEmitter<void> = new EventEmitter<void>();

  navigationEvent: EventEmitter<void> = new EventEmitter<void>();

  constructor() { }

  get gridValidationError(): GridValidationError {
    return this._gridValidationError;
  }

  set gridValidationError(value: GridValidationError) {
    this._gridValidationError = value;
  }

  get error(): boolean {
    return this._error
  }

  set error(value: boolean) {
    this._error = value
  }

  emitValidationEvent(event: any): void {
    this.emitProductManagementGridValidationEvent(event)
    this.emitRAndDGridValidationEvent(event)
    this.emitSalesForceGridValidationEvent(event)
    this.emitCorporateCommunicationsValidationEvent(event)
    this.emitTechnicalForceGridValidationEvent(event)
    this.emitLicencingGridValidationEvent(event)
  }

  emitProductManagementGridValidationEvent(event: any): void {
    this.productManagementGridValidationEvent.emit(event);
  }

  emitRAndDGridValidationEvent(event: any): void {
    this.rAndDGridValidationEvent.emit(event);
  }

  emitRAndDColumnHeaderNames(event: any): void {
    this.rAndDColumnsHeadersEvent.emit(event)
  }

  emitSalesForceGridValidationEvent(event: any): void {
    this.salesForceValidationEvent.emit(event)
  }

  emitCorporateCommunicationsValidationEvent(event: any): void {
    this.corporateCommunicationsValidationEvent.emit(event)
  }

  emitTechnicalForceGridValidationEvent(event: any): void {
    this.technicalForceValidationEvent.emit(event)
  }

  emitLicencingGridValidationEvent(event: any): void {
    this.licencingGridValidationEvent.emit(event)
  }

  emitNavigationEvent(event: any): void {
    this.navigationEvent.emit(event);
  }

  setComponentValidation(componentName: string, isValid: boolean): void {
    this.componentValidations[componentName] = isValid;
  }

  getComponentValidation(componentName: string): boolean {
    if(this.componentValidations[componentName] !== undefined) {
      return this.componentValidations[componentName]
    }
     return  true ;
  }

}
