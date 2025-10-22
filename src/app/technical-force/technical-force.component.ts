import { Component } from '@angular/core';
import {DecisionsDataService} from "../shared/services/decisions-data.service";
import {TechnicalForceData} from "../shared/interfaces/technical-force-details";
import {Components} from "../shared/enums/components";
import {GridValidationError} from "../shared/services/validation/GridValidation";
import {FirmDetailsService} from "../shared/services/firm-details-service";
import {GridValidationService} from "../shared/services/validation/grid-validation.service";
import {Grids} from "../shared/enums/grids";

@Component({
  selector: 'app-technical-force',
  templateUrl: './technical-force.component.html',
  styleUrls: ['../sales-force/sales-force.component.css']
})
export class TechnicalForceComponent {

  technicalForceData: TechnicalForceData;
  COMPONENT_NAME = Components.TECHNICAL_FORCE;
  gridValidationError!: GridValidationError;

  geographyTotalAllocationPercentage: number = 0
  sizeTotalAllocationPercentage: number = 0
  dmuTotalAllocationPercentage: number = 0
  endProductTotalAllocationPercentage: number = 0

  constructor(
    public firmDetailsService: FirmDetailsService,
    private gridValidationService: GridValidationService,
    private decisionsDataService: DecisionsDataService
  ) {
    this.technicalForceData = this.decisionsDataService.technicalForceDetails;
    this.subscribeToTechnicalForceGridValidationEvent();
  }

  ngOnInit() {
    this.calculateTotalAllocationPercentages();
  }

  subscribeToTechnicalForceGridValidationEvent() {
    this.gridValidationService.technicalForceValidationEvent.subscribe(btnData => {
      this.calculateTotalAllocationPercentages();
      this.gridValidationService.setComponentValidation(this.COMPONENT_NAME, this.isTechnicalForceDataValid());
      this.gridValidationService.emitNavigationEvent(btnData);
    });
  }

  calculateTotalAllocationPercentages() {
    this.geographyTotalAllocationPercentage = this.sumValues(this.technicalForceData.geography);
    this.sizeTotalAllocationPercentage = this.sumValues(this.technicalForceData.size);
    this.endProductTotalAllocationPercentage = this.sumValues(this.technicalForceData.end_product);
    this.dmuTotalAllocationPercentage = this.sumValues(this.technicalForceData.dmu);
  }

  sumValues(obj: any): number {
    const values = Object.values(obj).map(value => Number(value));
    return values.reduce((acc, value) => acc + value, 0);
  }

  isTechnicalForceDataValid(): boolean {
    return (
      this.isNumberOfTechnicalPersonsValid(this.technicalForceData.number_of_technical_people) &&
      this.isTechnicalTrainingBudgetValid(this.technicalForceData.technical_force_training) &&
      this.isPercentageValid(this.geographyTotalAllocationPercentage) &&
      this.isPercentageValid(this.sizeTotalAllocationPercentage) &&
      this.isPercentageValid(this.endProductTotalAllocationPercentage) &&
      this.isPercentageValid(this.dmuTotalAllocationPercentage)
    );
  }

  isNumberOfTechnicalPersonsValid(count: number): boolean {
    return this.isInRange(count, 0, 400);
  }

  isInRange(currentValue: number, minValue: number, maxValue: number): boolean {
    if (currentValue >= minValue && currentValue <= maxValue) {
      return true;
    }
    this.setGridValidationError(Grids.TECHNICAL_FORCE, `${currentValue} is not in the range of ${minValue} - ${maxValue}`);
    this.gridValidationService.gridValidationError = this.gridValidationError
    this.gridValidationService.error = true
    return false;
  }

  isTechnicalTrainingBudgetValid(budget: number): boolean {
    return this.isInRange(budget, 0, 10000);
  }

  isPercentageValid(percentage: number): boolean {
    if(percentage === 100) {
      return true
    }
    this.gridValidationError = {
      gridName: Grids.TECHNICAL_FORCE,
      errorMessage: "Not all percentage totals are equal to 100%"
    }
    this.gridValidationService.gridValidationError = this.gridValidationError
    this.gridValidationService.error = true
    return false;
  }

  setGridValidationError(gridName: Grids, errorMessage: string) {
    this.gridValidationError = { gridName, errorMessage };
  }

}
