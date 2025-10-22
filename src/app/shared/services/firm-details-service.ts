import {Injectable} from '@angular/core';
import {FirmDetails} from "../models/firm-details";
import {FirmLetter, FirmNumber} from "../enums/firm-number";

@Injectable({
  providedIn: 'root',
})

export class FirmDetailsService {

  private _firmDetails: FirmDetails = new FirmDetails("Blue", FirmNumber.TWO, 1, "Test")

  constructor() {

  }

  get firmDetails(): FirmDetails {
    return this._firmDetails;
  }

  set firmDetails(value: FirmDetails) {
    this._firmDetails = value
  }

  set firmName(value: string){
    this._firmDetails.name = value;
  }

  get firmName(){
    return this._firmDetails.name;
  }

  get firmNumber(){
    return this._firmDetails.firm_number;
  }

  get firmLetter(){
    return this._firmDetails.letter
  }

  get firmProductNameStructure(): RegExp {
    return this._firmDetails.productNameStructure
  }

  get firmDevelopmentSpecCodeStructure(): RegExp {
    return this._firmDetails.firmDevelopmentSpecCodeStructure
  }


}
