import { Component } from '@angular/core';
import {UiService} from "../../../shared/services/ui/ui.service";
import {TimerData} from "../../../shared/models/timer-data";

@Component({
  selector: 'app-time-card',
  templateUrl: './time-card.component.html',
  styleUrls: ['./time-card.component.css']
})
export class TimeCardComponent {

  constructor(public uiService: UiService) {

  }


}
