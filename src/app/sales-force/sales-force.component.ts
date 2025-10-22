import {Component} from '@angular/core';
import {Geography, SalesForceData, Size} from "../shared/interfaces/sales-force-details";
import {FirmDetailsService} from "../shared/services/firm-details-service";
import {GridValidationService} from "../shared/services/validation/grid-validation.service";
import {GridValidationError} from "../shared/services/validation/GridValidation";
import {DecisionsDataService} from "../shared/services/decisions-data.service";
import {Grids} from "../shared/enums/grids";
import {Components} from "../shared/enums/components";

@Component({
  selector: 'app-sales-force',
  templateUrl: './sales-force.component.html',
  styleUrls: ['./sales-force.component.css'],
})
export class SalesForceComponent {

  organisational_structure_codes = ['Geography', 'Size', 'End Product'];

  salesForceData: SalesForceData;
  COMPONENT_NAME = Components.SALES_FORCE;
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
    this.salesForceData = this.decisionsDataService.salesForceDetails;
    this.salesForceData.organisational_structure_code = this.organisational_structure_codes[0];
    this.subscribeToSalesForceGridValidationEvent();
  }

  ngOnInit() {
    this.calculateTotalAllocationPercentages();
  }

  subscribeToSalesForceGridValidationEvent() {
    this.gridValidationService.salesForceValidationEvent.subscribe(btnData => {
      this.calculateTotalAllocationPercentages();
      this.gridValidationService.setComponentValidation(this.COMPONENT_NAME, this.isSalesForceDataValid());
      this.gridValidationService.emitNavigationEvent(btnData);
    });
  }

  calculateTotalAllocationPercentages() {
    this.geographyTotalAllocationPercentage = this.sumValues(this.salesForceData.geography);
    this.sizeTotalAllocationPercentage = this.sumValues(this.salesForceData.size);
    this.endProductTotalAllocationPercentage = this.sumValues(this.salesForceData.end_product);
    this.dmuTotalAllocationPercentage = this.sumValues(this.salesForceData.dmu);
  }

  sumValues(obj: any): number {
    const values = Object.values(obj).map(value => Number(value));
    return values.reduce((acc, value) => acc + value, 0);
  }

  isSalesForceDataValid(): boolean {
    return (
      this.isNumberOfSalesPersonsValid(this.salesForceData.number_of_sales_people) &&
      this.isSalesTrainingBudgetValid(this.salesForceData.sales_training) &&
      this.isOrganizationalStructureCodeValid(this.salesForceData.organisational_structure_code) &&
      this.isPercentageValid(this.geographyTotalAllocationPercentage) &&
      this.isPercentageValid(this.sizeTotalAllocationPercentage) &&
      this.isPercentageValid(this.endProductTotalAllocationPercentage) &&
      this.isPercentageValid(this.dmuTotalAllocationPercentage)
    );
  }

  isOrganizationalStructureCodeValid(code: string): boolean {
    return this.organisational_structure_codes.includes(code);
  }

  isNumberOfSalesPersonsValid(count: number): boolean {
    return this.isInRange(count, 0, 400);
  }

  isInRange(currentValue: number, minValue: number, maxValue: number): boolean {
    if (currentValue >= minValue && currentValue <= maxValue) {
      return true;
    }
    this.setGridValidationError(Grids.SALES_FORCE, `${currentValue} is not in the range of ${minValue} - ${maxValue}`);
    this.gridValidationService.gridValidationError = this.gridValidationError
    this.gridValidationService.error = true
    return false;
  }

  isSalesTrainingBudgetValid(budget: number): boolean {
    return this.isInRange(budget, 0, 10000);
  }

  isPercentageValid(percentage: number): boolean {
    if(percentage === 100) {
      return true
    }
    this.gridValidationError = {
      gridName: Grids.SALES_FORCE,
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
