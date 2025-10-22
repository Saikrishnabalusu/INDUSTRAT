import {Injectable} from '@angular/core';
import {DecisionsDataService} from "./decisions-data.service";
import {BudgetPopupData} from "../interfaces/budget-popup-data";

@Injectable({
  providedIn: 'root'
})
export class BudgetPopupService {

  decisionsData: DecisionsDataService
  // private _budgetPopupData!: BudgetPopupData

  constructor(decisionsData: DecisionsDataService) {
    this.decisionsData = decisionsData
  }

  get originalBudget(): number {
    return 4000
  }

  get budgetIncreaseOrDecrease(): number {
    return 0
  }

  get productPromotionCost(): number {
    return this.decisionsData.decisions.products.reduce((sum, product) => sum + (product.promotion_cost || 0 ),0 )
  }

  get productAdvertisingCost(): number {
    return this.decisionsData.decisions.products.reduce((sum, product) => sum + (product.advertising_cost || 0 ),0 )
  }

  get salesForceCost(): number {
    return this.decisionsData.decisions.salesForceDetails.sales_training * this.decisionsData.salesForceDetails.number_of_sales_people
  }

  get technicalForceCost(): number {
    return this.decisionsData.decisions.technicalForceDetails.technical_force_training * this.decisionsData.technicalForceDetails.number_of_technical_people
  }

  get corporateMarketingCost(): number {
    return this.decisionsData.decisions.technicalForceDetails.communications
  }

  get researchInvestment(): number {
    return this.decisionsData.researchAndDevelopmentDetails.investment || 0
  }

  get developmentInvestment(): number {

    return this.decisionsData.researchAndDevelopmentDetails.development_details.reduce((sum, item) => sum + (item.budget || 0), 0)
  }

  get marketInvestment(): number {
    return 0
  }

  get budgetPopupData(): BudgetPopupData {
    return {
      original_budget: this.originalBudget,
      increase_or_decrease: this.budgetIncreaseOrDecrease,
      product_promotion_cost: this.productPromotionCost,
      product_advertising_cost: this.productAdvertisingCost,
      sales_force_cost: this.salesForceCost,
      technical_force_cost: this.technicalForceCost,
      corporate_marketing_cost: this.corporateMarketingCost,
      research_investment: this.researchInvestment,
      development_investment: this.developmentInvestment,
      market_investment: this.marketInvestment
    }
  }

  get totalExpenses(): number {
    return (
      this.budgetPopupData.product_promotion_cost +
      this.budgetPopupData.product_advertising_cost +
      this.budgetPopupData.sales_force_cost +
      this.budgetPopupData.technical_force_cost +
      this.budgetPopupData.corporate_marketing_cost +
      this.budgetPopupData.research_investment +
      this.budgetPopupData.development_investment +
      this.budgetPopupData.market_investment
    )
  }

  get totalAvailableBudget(): number {
    return this.originalBudget - this.budgetIncreaseOrDecrease
  }

  get fundsAvailableAfterAllExpenses(): number {
    return this.totalAvailableBudget - this.totalExpenses
  }



}
