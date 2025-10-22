import { Injectable } from '@angular/core';
import { FirmDetails } from './models/firm-details';
import { FirmDetailsService } from './services/firm-details-service';
import { FirmNumber } from './enums/firm-number';
import { FundTransferDetails } from './models/fund-transfer-details';

@Injectable({
  providedIn: 'root',
})
export class FundTransferService {
  public firmDetailsService: FirmDetailsService;
  constructor(firmDetailsService: FirmDetailsService) {
    this.firmDetailsService = firmDetailsService;
  }

  // currentFirmDetails: any;
  // public currentFirm: string = this.currentFirmDetails._firmDetails.firm_number;

  getFundTransferData(firm_number: FirmNumber): FundTransferDetails[] {
    if (firm_number === FirmNumber.ONE)
      return [
        {
          firm_name: 'Firm 2',
          funds_from: 1000,
          funds_to: 0,
        },
        { firm_name: 'Firm 3', funds_from: 1000, funds_to: 10 },
        { firm_name: 'Firm 4', funds_from: 1000, funds_to: 0 },
        { firm_name: 'Firm 5', funds_from: 1000, funds_to: 0 },
      ];
    else if (firm_number === FirmNumber.TWO)
      return [
        { firm_name: 'Firm 1', funds_from: 1000, funds_to: 10 },
        { firm_name: 'Firm 3', funds_from: 1000, funds_to: 0 },
        { firm_name: 'Firm 4', funds_from: 1000, funds_to: 0 },
        { firm_name: 'Firm 5', funds_from: 1000, funds_to: 0 },
      ];
    else if (firm_number === FirmNumber.THREE)
      return [
        { firm_name: 'Firm 1', funds_from: 1000, funds_to: 10 },
        { firm_name: 'Firm 2', funds_from: 1000, funds_to: 0 },
        { firm_name: 'Firm 4', funds_from: 1000, funds_to: 0 },
        { firm_name: 'Firm 5', funds_from: 1000, funds_to: 0 },
      ];
    else if (firm_number === FirmNumber.FOUR)
      return [
        { firm_name: 'Firm 1', funds_from: 1000, funds_to: 0 },
        { firm_name: 'Firm 2', funds_from: 1000, funds_to: 0 },
        { firm_name: 'Firm 3', funds_from: 1000, funds_to: 0 },
        { firm_name: 'Firm 5', funds_from: 1000, funds_to: 0 },
      ];
    else if (firm_number === FirmNumber.FIVE) {
      return [
        { firm_name: 'Firm 1', funds_from: 1000, funds_to: 0 },
        { firm_name: 'Firm 2', funds_from: 1000, funds_to: 0 },
        { firm_name: 'Firm 3', funds_from: 1000, funds_to: 0 },
        { firm_name: 'Firm 4', funds_from: 1000, funds_to: 0 },
      ];
    } else {
      return [
        { firm_name: 'Firm 1', funds_from: 1000, funds_to: 0 },
        { firm_name: 'Firm 2', funds_from: 1000, funds_to: 0 },
        { firm_name: 'Firm 3', funds_from: 1000, funds_to: 0 },
        { firm_name: 'Firm 4', funds_from: 1000, funds_to: 0 },
      ];
    }
  }
}
