import {Component, EventEmitter, Output} from '@angular/core';
import {BudgetPopupService} from "../shared/services/budget-popup.service";
import {BudgetPopupData} from "../shared/interfaces/budget-popup-data";

@Component({
  selector: 'app-budget-popup',
  templateUrl: './budget-popup.component.html',
  styleUrls: ['./budget-popup.component.css']
})
export class BudgetPopupComponent {

  @Output() closePopup: EventEmitter<void> = new EventEmitter<void>();

  constructor(public budgetPopupService: BudgetPopupService) {
  }

  get budgetPopupData(): BudgetPopupData {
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

  onClose(): void {
    this.closePopup.emit();
  }


}
