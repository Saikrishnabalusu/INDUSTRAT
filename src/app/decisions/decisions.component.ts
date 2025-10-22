import {Component, ViewChild} from '@angular/core';
import {DecisionsViewType} from "../shared/enums/decisions-view-type";
import {UiService} from "../shared/services/ui/ui.service";
import {TimerData} from "../shared/models/timer-data";
import {GridValidationService} from "../shared/services/validation/grid-validation.service";
import {DecisionsDataService} from "../shared/services/decisions-data.service";

@Component({
  selector: 'app-decisions',
  templateUrl: './decisions.component.html',
  styleUrls: ['./decisions.component.css']
})
export class DecisionsComponent {

  public decisionsViewType = DecisionsViewType;

  constructor(
    public uiService: UiService,
    public gridValidationService: GridValidationService,
    public decisionsDataService: DecisionsDataService
  ) {
    this.uiService.setTimer(new TimerData(0,10,20))
    this.uiService.startTimer()
  }

}
