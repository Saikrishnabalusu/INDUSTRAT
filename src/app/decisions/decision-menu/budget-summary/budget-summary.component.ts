import { Component } from '@angular/core';
import {BudgetPopupService} from "../../../shared/services/budget-popup.service";
import {BudgetPopupData} from "../../../shared/interfaces/budget-popup-data";

@Component({
  selector: 'app-budget-summary',
  templateUrl: './budget-summary.component.html',
  styleUrls: ['./budget-summary.component.css']
})
export class BudgetSummaryComponent {

  constructor(public budgetPopupService: BudgetPopupService) {
  }

  get budgetSummary(): BudgetPopupData {
    return this.budgetPopupService.budgetPopupData
  }

  get totalExpenses(): number {

    return this.budgetPopupService.totalExpenses
  }

  get totalAvailableBudget(): number {
    return this.budgetPopupService.totalAvailableBudget
  }

  get fundsAvailableAfterAllExpenses(): number {
    return this.budgetPopupService.fundsAvailableAfterAllExpenses
  }

}
