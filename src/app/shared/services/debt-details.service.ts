import { Injectable } from '@angular/core';
import { DEBT_DETAILS, DebtDetails } from '../interfaces/debt-details';
import { FundTransferDetails } from '../models/fund-transfer-details';
import { FirmDetailsService } from './firm-details-service';
import { FirmNumber } from '../enums/firm-number';

@Injectable({
  providedIn: 'root',
})
export class DebtDetailsService {
  private _debtDetails: DebtDetails = DEBT_DETAILS;

  constructor() {}

  // currentFirmDetails: any;
  // public currentFirm: string = this.currentFirmDetails._firmDetails.firm_number;

  getDebtDetailsData(period_number: number) {
    if (period_number === 1)
      return [
        {
          blank1: 'Loan Amount',
          period1: this.getLoanAmount(),
        },
        {
          blank1: 'Length',
          period1: this.getlengthofRepaymantPeriod(),
        },
        {
          blank1: 'Interest Rate',
          period1: this.getinterestratePeriod(),
        },
      ];
    else if (period_number === 2)
      return [
        {
          blank1: 'Loan Amount',
          period2: this.getLoanAmount(),
        },
        {
          blank1: 'Length',
          period2: this.getlengthofRepaymantPeriod(),
        },
        {
          blank1: 'Interest Rate',
          period2: this.getinterestratePeriod(),
        },
      ];
    else if (period_number === 3)
      return [
        {
          blank1: 'Loan Amount',
          period3: this.getLoanAmount(),
        },
        {
          blank1: 'Length',
          period3: this.getlengthofRepaymantPeriod(),
        },
        {
          blank1: 'Interest Rate',
          period3: this.getinterestratePeriod(),
        },
      ];
    else if (period_number === 4)
      return [
        {
          blank1: 'Loan Amount',
          period4: this.getLoanAmount(),
        },
        {
          blank1: 'Length',
          period4: this.getlengthofRepaymantPeriod(),
        },
        {
          blank1: 'Interest Rate',
          period4: this.getinterestratePeriod(),
        },
      ];
    else if (period_number === 5)
      return [
        {
          blank1: 'Loan Amount',
          period5: this.getLoanAmount(),
        },
        {
          blank1: 'Length',
          period5: this.getlengthofRepaymantPeriod(),
        },
        {
          blank1: 'Interest Rate',
          period5: this.getinterestratePeriod(),
        },
      ];
    else if (period_number === 6)
      return [
        {
          blank1: 'Loan Amount',
          period6: this.getLoanAmount(),
        },
        {
          blank1: 'Length',
          period6: this.getlengthofRepaymantPeriod(),
        },
        {
          blank1: 'Interest Rate',
          period6: this.getinterestratePeriod(),
        },
      ];
    else if (period_number === 7)
      return [
        {
          blank1: 'Loan Amount',
          period7: this.getLoanAmount(),
        },
        {
          blank1: 'Length',
          period7: this.getlengthofRepaymantPeriod(),
        },
        {
          blank1: 'Interest Rate',
          period7: this.getinterestratePeriod(),
        },
      ];
    else if (period_number === 8)
      return [
        {
          blank1: 'Loan Amount',
          period8: this.getLoanAmount(),
        },
        {
          blank1: 'Length',
          period8: this.getlengthofRepaymantPeriod(),
        },
        {
          blank1: 'Interest Rate',
          period8: this.getinterestratePeriod(),
        },
      ];
    else {
      return [
        {
          blank1: 'Loan Amount',
          period9: this.getLoanAmount(),
        },
        {
          blank1: 'Length',
          period9: this.getlengthofRepaymantPeriod(),
        },
        {
          blank1: 'Interest Rate',
          period9: this.getinterestratePeriod(),
        },
      ];
    }
  }

  get debtDetails(): DebtDetails {
    return this._debtDetails;
  }

  set debtDetails(details: DebtDetails) {
    this._debtDetails = details;
  }
  getLoanAmount() {
    return this.debtDetails.loanForThisPeriod;
  }
  getlengthofRepaymantPeriod() {
    return this.debtDetails.lengthOfRepaymentPeriod;
  }
  getinterestratePeriod() {
    return this.debtDetails.rateOfInterest;
  }
}
