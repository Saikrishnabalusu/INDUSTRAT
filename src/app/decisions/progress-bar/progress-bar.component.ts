import {ChangeDetectorRef, Component, Input, OnInit} from '@angular/core';
import {UiService} from "../../shared/services/ui/ui.service";

@Component({
  selector: 'app-progress-bar',
  templateUrl: './progress-bar.component.html',
  styleUrls: ['./progress-bar.component.css']
})
export class ProgressBarComponent implements OnInit {

  @Input() totalTime!: number;
  @Input() currentTime!: number;

  totalTimeInSeconds!: number
  progressPercentage!: number;
  timeLeft!: string;

  constructor(private cdr: ChangeDetectorRef, public uiService: UiService) {} // Inject ChangeDetectorRef

  ngOnInit() {
    this.totalTimeInSeconds = this.uiService.getTimer().hours * 60 * 60 + this.uiService.getTimer().minutes * 60 + this.uiService.getTimer().seconds;
  }
}
