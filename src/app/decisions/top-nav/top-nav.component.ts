import {Component} from '@angular/core';
import {UiService} from "../../shared/services/ui/ui.service";
import {EMPTY_NAVIGATION_ITEM} from "../../../app/shared/interfaces/navigation-item";
import {DecisionsDataService} from "../../shared/services/decisions-data.service";
import {GridValidationService} from "../../shared/services/validation/grid-validation.service";
import {Components} from "../../shared/enums/components";

@Component({
  selector: 'app-top-nav',
  templateUrl: './top-nav.component.html',
  styleUrls: ['./top-nav.component.css'],
})
export class TopNavComponent {

  public EMPTY_NAVIGATION_ITEM = EMPTY_NAVIGATION_ITEM

  constructor(public uiService: UiService,
              private decisionsService: DecisionsDataService,
              private gridValidationService: GridValidationService
  ) {

  }

  onPrint(){

  }

  onSave(){
    this.gridValidationService.emitValidationEvent(this.uiService.activeNavItem);
    const isProductsManagementGridValid = this.gridValidationService.getComponentValidation(Components.PRODUCT_MANAGEMENT);
    if (isProductsManagementGridValid) {
      // Perform the save logic
      this.decisionsService.products
    } else {
      // Handle validation failure
    }
  }

  onSubmit(){

  }

}
