import {Component} from '@angular/core';
import {DecisionsDataService} from "../shared/services/decisions-data.service";
import {GridValidationError} from "../shared/interfaces/grid-validation-error";
import {Grids} from "../shared/enums/grids";
import {GridValidationService} from "../shared/services/validation/grid-validation.service";
import {Components} from "../shared/enums/components";

@Component({
  selector: 'app-corporate-communication',
  templateUrl: './corporate-communication.component.html',
  styleUrls: ['./corporate-communication.component.css']
})
export class CorporateCommunicationComponent {

  corporateCommunicationsBudget: number
  gridValidationError!: GridValidationError
  COMPONENT_NAME = Components.CORPORATE_COMMUNICATION;

  constructor(
    public decisionsDataService: DecisionsDataService,
    public gridValidationService: GridValidationService
    ) {
    this.corporateCommunicationsBudget = this.decisionsDataService.corporateCommunicationsBudget
    this.subscribeToCorporateCommunicationsGridValidationEvent()
  }

  subscribeToCorporateCommunicationsGridValidationEvent() {
    this.gridValidationService.corporateCommunicationsValidationEvent.subscribe(btnData => {
      this.gridValidationService.setComponentValidation(this.COMPONENT_NAME, this.isCorporateCommunicationsBudgetValid());
      this.gridValidationService.emitNavigationEvent(btnData);
    });
  }

  isCorporateCommunicationsBudgetValid(): boolean {
    if(this.corporateCommunicationsBudget >= 0 && this.corporateCommunicationsBudget <= 100000) {
      return true
    }
    this.gridValidationError = {
      gridName: Grids.CORPORATE_COMMUNICATION,
      errorMessage: `${this.corporateCommunicationsBudget} is not in the range 0.0 to 100000.0 `
    }
    this.gridValidationService.gridValidationError = this.gridValidationError
    this.gridValidationService.error = true
    return false;
  }


}
