import {ProductDetails, PRODUCTS} from "../interfaces/product-details";
import {DEFAULT_USER_DETAILS, UserDetails} from "../interfaces/user-details";
import {
  EMPTY_SALES_FORCE_DETAILS,
  SalesForceData,
  SalesForceDetails,
  STATIC_SALES_FORCE_DATA
} from "../interfaces/sales-force-details";
import {
  STATIC_TECHNICAL_FORCE_DATA,
  TechnicalForceData
} from "../interfaces/technical-force-details";
import {DUMMY_R_AND_D_DETAILS, EMPTY_R_AND_D_DETAILS, RAndDDetails} from "../interfaces/r-and-d-details";
import {DUMMY_LICENCE_LIST, EMPTY_LICENCE_LIST, Licenses} from "../interfaces/licenses";
import {EMPTY_MARKET_LIST, MarketResearchDetails} from "../interfaces/market-research-details";

export class Decisions{

  private _userDetails: UserDetails
  private _products: ProductDetails[]
  private _salesForceDetails: SalesForceData
  private _technicalForceDetails: TechnicalForceData
  private _researchAndDevelopmentDetails: RAndDDetails
  private _licenses: Licenses
  private _marketResearchDetails: MarketResearchDetails

  constructor() {
    this._products = PRODUCTS
    this._userDetails = DEFAULT_USER_DETAILS // Title in Delphi pascal code
    this._salesForceDetails = STATIC_SALES_FORCE_DATA
    this._technicalForceDetails = STATIC_TECHNICAL_FORCE_DATA
    this._researchAndDevelopmentDetails = DUMMY_R_AND_D_DETAILS
    // this._licenses = EMPTY_LICENCE_LIST
    this._licenses = DUMMY_LICENCE_LIST
    this._marketResearchDetails = EMPTY_MARKET_LIST
  }

  get products(): ProductDetails[] {
    return this._products;
  }

  set products(value: ProductDetails[]) {
    this._products = value;
  }

  get userDetails(): UserDetails {
    return this._userDetails;
  }

  set userDetails(value: UserDetails) {
    this._userDetails = value;
  }

  get salesForceDetails(): SalesForceData {
    return this._salesForceDetails;
  }

  set salesForceDetails(value: SalesForceData) {
    this._salesForceDetails = value;
  }

  get technicalForceDetails(): TechnicalForceData {
    return this._technicalForceDetails;
  }

  set technicalForceDetails(value: TechnicalForceData) {
    this._technicalForceDetails = value;
  }

  get researchAndDevelopmentDetails(): RAndDDetails {
    return this._researchAndDevelopmentDetails;
  }

  set researchAndDevelopmentDetails(value: RAndDDetails) {
    this._researchAndDevelopmentDetails = value;
  }

  get licenses(): Licenses {
    return this._licenses;
  }

  set licenses(value: Licenses) {
    this._licenses = value;
  }

  get marketResearchDetails(): MarketResearchDetails {
    return this._marketResearchDetails;
  }

  set marketResearchDetails(value: MarketResearchDetails) {
    this._marketResearchDetails = value;
  }
}
