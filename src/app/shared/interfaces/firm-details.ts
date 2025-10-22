import {FirmLetter, FirmNumber} from "../enums/firm-number";

export interface IFirmDetails {
  name: string
  _firm_number: FirmNumber
  letter: FirmLetter
}
