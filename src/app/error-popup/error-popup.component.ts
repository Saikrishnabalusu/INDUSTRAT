import { Component } from '@angular/core';
import {GridValidationService} from "../shared/services/validation/grid-validation.service";

@Component({
  selector: 'app-error-popup',
  templateUrl: './error-popup.component.html',
  styleUrls: ['./error-popup.component.css']
})
export class ErrorPopupComponent {

  constructor(public validationService: GridValidationService) {
  }

  closePopup() {
    this.validationService.error = false;
  }

}
