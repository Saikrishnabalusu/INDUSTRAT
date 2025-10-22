import { Injectable } from '@angular/core';
import {TimerData} from "../../models/timer-data";

@Injectable({
  providedIn: 'root'
})
export class TimerService {

  private _timerData = new TimerData(0,0,0)

  constructor() { }

  get timerData(): TimerData {
    return this._timerData;
  }

  set timerData(value: TimerData) {
    this._timerData = value;
  }

  startTimer(): void {
    const timerInterval = setInterval(() => {
      if (this._timerData.hours === 0 && this._timerData.minutes === 0 && this._timerData.seconds === 0) {
        clearInterval(timerInterval);
        return;
      }

      if (this._timerData.minutes === 0 && this._timerData.seconds === 0) {
        this._timerData.hours--;
        this._timerData.minutes = 59;
        this._timerData.seconds = 59;
      } else if (this._timerData.seconds === 0) {
        this._timerData.minutes--;
        this._timerData.seconds = 59;
      } else {
        this._timerData.seconds--;
      }
    }, 1000);
  }


}
