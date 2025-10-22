import { Injectable } from '@angular/core';
import {Decisions} from "../models/decisions";
import {ProductDetails} from "../interfaces/product-details";
import {UserDetails} from "../interfaces/user-details";
import {SalesForceData} from "../interfaces/sales-force-details";
import {TechnicalForceData} from "../interfaces/technical-force-details";
import {RAndDDetails} from "../interfaces/r-and-d-details";
import {Licenses} from "../interfaces/licenses";
import {MarketResearchDetails} from "../interfaces/market-research-details";

@Injectable({
  providedIn: 'root',
})
export class DecisionsDataService {

  get decisions(): Decisions {
    return this._decisions;
  }

  get copiedData(): any {
    return this._copiedData;
  }

  set copiedData(value: any) {
    this._copiedData = value;
  }

  private _decisions: Decisions = new Decisions()

  private _copiedData: any = null

  constructor() {}

  get products(): ProductDetails[] {
    return this._decisions.products;
  }

  set products(value: ProductDetails[]) {
    this._decisions.products = value
  }

  get userDetails(): UserDetails {
    return this._decisions.userDetails;
  }

  set userDetails(value: UserDetails) {
    this._decisions.userDetails = value;
  }

  get salesForceDetails(): SalesForceData {
    return this._decisions.salesForceDetails;
  }

  set salesForceDetails(value: SalesForceData) {
    this._decisions.salesForceDetails = value;
  }

  get technicalForceDetails(): TechnicalForceData {
    return this._decisions.technicalForceDetails;
  }

  set technicalForceDetails(value: TechnicalForceData) {
    this._decisions.technicalForceDetails = value;
  }

  get corporateCommunicationsBudget(): number {
    return  this._decisions.technicalForceDetails.communications;
  }

  set corporateCommunicationsBudget(budget: number) {
    this._decisions.technicalForceDetails.communications = budget;
  }

  get researchAndDevelopmentDetails(): RAndDDetails {
    return this._decisions.researchAndDevelopmentDetails;
  }

  set researchAndDevelopmentDetails(value: RAndDDetails) {
    this._decisions.researchAndDevelopmentDetails = value;
  }

  get licenses(): Licenses {
    return this._decisions.licenses;
  }

  set licenses(value: Licenses) {
    this._decisions.licenses = value;
  }

  get marketResearchDetails(): MarketResearchDetails {
    return this._decisions.marketResearchDetails;
  }

  set marketResearchDetails(value: MarketResearchDetails) {
    this._decisions.marketResearchDetails = value;
  }


  saveProducts(value: ProductDetails[]) {

  }

  openDecisionsByPeriodNumber(periodNumber: number) {

  }

  saveDecisions() {

  }

  submitDecisions() {

  }


}
