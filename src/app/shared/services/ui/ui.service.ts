import {Injectable} from '@angular/core';
import {EMPTY_NAVIGATION_ITEM, NavigationItem} from "../../interfaces/navigation-item";
import {DecisionsViewType} from "../../enums/decisions-view-type";
import {FirmDetails} from "../../models/firm-details";
import {Logo,} from "../../interfaces/logo";
import {TimerService} from "../timer/timer.service";
import {TimerData} from "../../models/timer-data";
import {FirmDetailsService} from "../firm-details-service";
import {LOGO_DATA} from "../../constants/logo-details";
import {DECISIONS} from "../../constants/decisiosns";
import {REPORTS} from "../../constants/reports";
import {TOOLS} from "../../constants/tools";

@Injectable({
  providedIn: 'root'
})
export class UiService {

  private _activeNavItem: NavigationItem

  private _decisionsViewType: DecisionsViewType

  constructor(
    private timerService: TimerService,
    private firmDetailsService: FirmDetailsService
  ) {
    this._activeNavItem = EMPTY_NAVIGATION_ITEM
    this._decisionsViewType = DecisionsViewType.CARD
  }

  get logoData(): Logo {
    return LOGO_DATA;
  }

  get reports(): NavigationItem[] {
    return REPORTS
  }

  get tools(): NavigationItem[] {
    return TOOLS
  }

  get decisions(): NavigationItem[] {
    return DECISIONS
  }

  get activeNavItem(): NavigationItem  {
    return this._activeNavItem;
  }

  set activeNavItem(value: NavigationItem ) {
    this._activeNavItem = value;
  }

  get decisionsViewType(): DecisionsViewType {
    return this._decisionsViewType;
  }

  set decisionsViewType(value: DecisionsViewType) {
    this._decisionsViewType = value;
  }

  setTimer(timerData = new TimerData(0,0,0)) {
    this.timerService.timerData = timerData
  }

  getTimer(): TimerData {
    return this.timerService.timerData
  }

  startTimer() {
    this.timerService.startTimer()
  }

  get firmDetails(): FirmDetails {
    return this.firmDetailsService.firmDetails
  }

  set firmDetails(value: FirmDetails) {
    this.firmDetailsService.firmDetails = value
  }

}
