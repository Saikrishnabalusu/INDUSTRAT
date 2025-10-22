import { FirmLetter, FirmNumber } from '../enums/firm-number';
import { IFirmDetails } from '../interfaces/firm-details';

const firmRegexPatterns = {
  [FirmNumber.ONE]: /^[KL]A[A-Z]{2}$/,
  [FirmNumber.TWO]: /^[KL]E[A-Z]{2}$/,
  [FirmNumber.THREE]: /^[KL]I[A-Z]{2}$/,
  [FirmNumber.FOUR]: /^[KL]O[A-Z]{2}$/,
  [FirmNumber.FIVE]: /^[KL]U[A-Z]{2}$/,
};

const firmDevelopmentSpecCodeRegexPatterns = {
  [FirmNumber.ONE]: /^P[KL]A\d{1,2}$/,
  [FirmNumber.TWO]: /^P[KL]E\d{1,2}$/,
  [FirmNumber.THREE]: /^P[KL]I\d{1,2}$/,
  [FirmNumber.FOUR]: /^P[KL]O\d{1,2}$/,
  [FirmNumber.FIVE]: /^P[KL]U\d{1,2}$/,
};

export class FirmDetails {
  private _name: string;
  private _firm_number: FirmNumber;
  private _period_number: number;
  private _industry_name: string;
  private _letter: FirmLetter;
  private _productNameStructure: RegExp;
  private _firmDevelopmentSpecCodeStructure: RegExp;

  constructor(
    name: string,
    firm_number: FirmNumber,
    period_number: number,
    industry_name: string
  ) {
    this._name = name;
    this._firm_number = firm_number;
    this._period_number = period_number;
    this._industry_name = industry_name;
    this._letter = this.getFirmLetter(firm_number);
    this.setProductNameStructure();
    this._productNameStructure = this.productNameStructure;
    this.setFirmDevelopmentSpecCodeStructure();
    this._firmDevelopmentSpecCodeStructure =
      this.firmDevelopmentSpecCodeStructure;
  }

  private getFirmLetter(number: FirmNumber): FirmLetter {
    switch (number) {
      case FirmNumber.ONE:
        return FirmLetter.A;
      case FirmNumber.TWO:
        return FirmLetter.E;
      case FirmNumber.THREE:
        return FirmLetter.I;
      case FirmNumber.FOUR:
        return FirmLetter.O;
      case FirmNumber.FIVE:
        return FirmLetter.U;
      default:
        throw new Error('Invalid FirmNumber');
    }
  }

  get name(): string {
    return this._name;
  }

  set name(value: string) {
    this._name = value;
  }

  get firm_number(): any {
    return this._firm_number;
  }

  set firm_number(value: FirmNumber) {
    this._firm_number = value;
    this.setProductNameStructure(); // Update the regex pattern when the number changes
  }

  get period_number(): number {
    return this._period_number;
  }

  set period_number(value: number) {
    this._period_number = value;
  }

  get industry_name(): string {
    return this._industry_name;
  }

  set industry_name(value: string) {
    this._industry_name = value;
  }

  get letter(): FirmLetter {
    return this._letter;
  }

  set letter(value: FirmLetter) {
    this._letter = value;
  }

  get productNameStructure(): RegExp {
    return this._productNameStructure;
  }

  private setProductNameStructure(): void {
    switch (this._firm_number) {
      case FirmNumber.ONE:
        this._productNameStructure = firmRegexPatterns[FirmNumber.ONE];
        break;
      case FirmNumber.TWO:
        this._productNameStructure = firmRegexPatterns[FirmNumber.TWO];
        break;
      case FirmNumber.THREE:
        this._productNameStructure = firmRegexPatterns[FirmNumber.THREE];
        break;
      case FirmNumber.FOUR:
        this._productNameStructure = firmRegexPatterns[FirmNumber.FOUR];
        break;
      case FirmNumber.FIVE:
        this._productNameStructure = firmRegexPatterns[FirmNumber.FIVE];
        break;
      default:
        this._productNameStructure = /invalid/;
    }
  }

  get firmDevelopmentSpecCodeStructure(): RegExp {
    return this._firmDevelopmentSpecCodeStructure;
  }

  private setFirmDevelopmentSpecCodeStructure() {
    switch (this._firm_number) {
      case FirmNumber.ONE:
        this._firmDevelopmentSpecCodeStructure =
          firmDevelopmentSpecCodeRegexPatterns[FirmNumber.ONE];
        break;
      case FirmNumber.TWO:
        this._firmDevelopmentSpecCodeStructure =
          firmDevelopmentSpecCodeRegexPatterns[FirmNumber.TWO];
        break;
      case FirmNumber.THREE:
        this._firmDevelopmentSpecCodeStructure =
          firmDevelopmentSpecCodeRegexPatterns[FirmNumber.THREE];
        break;
      case FirmNumber.FOUR:
        this._firmDevelopmentSpecCodeStructure =
          firmDevelopmentSpecCodeRegexPatterns[FirmNumber.FOUR];
        break;
      case FirmNumber.FIVE:
        this._firmDevelopmentSpecCodeStructure =
          firmDevelopmentSpecCodeRegexPatterns[FirmNumber.FIVE];
        break;
      default:
        this._firmDevelopmentSpecCodeStructure = /invalid/;
    }
  }
}
