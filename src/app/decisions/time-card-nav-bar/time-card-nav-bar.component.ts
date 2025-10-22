import { Component } from '@angular/core';
import {UiService} from "../../shared/services/ui/ui.service";
import {DecisionsDataService} from "../../shared/services/decisions-data.service";

@Component({
  selector: 'app-time-card-nav-bar',
  templateUrl: './time-card-nav-bar.component.html',
  styleUrls: ['./time-card-nav-bar.component.css']
})



export class TimeCardNavBarComponent {



  constructor(public uiService: UiService, private decisionsService: DecisionsDataService) {

  }

  openPeriodListDialogBox(){

  }

  openPastPeriodDecisions(periodNumber: number) {
    this.decisionsService.openDecisionsByPeriodNumber(periodNumber)
  }

  openLastSavedDecisions() {

  }
}
