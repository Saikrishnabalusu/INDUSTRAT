export interface DebtDetails {
  loanForThisPeriod: number;
  lengthOfRepaymentPeriod: number;
  maximumDebtAllowed: number;
  rateOfInterest: number;
  blank1: string;
  period1: number;

  debts: DebtHistory[];
}
export interface DebtHistory {
  loanAmount: number;
  length: number;
  interest: number;
}

export const DEBT_DETAILS: DebtDetails = {
  loanForThisPeriod: 0,
  lengthOfRepaymentPeriod: 5,
  maximumDebtAllowed: 4000,
  rateOfInterest: 10,
  blank1: 'teststaticData',
  period1: 0,
  debts: [
    {
      loanAmount: 0,
      length: 0,
      interest: 0,
    },
    {
      loanAmount: 0,
      length: 0,
      interest: 0,
    },
    {
      loanAmount: 0,
      length: 0,
      interest: 0,
    },
    {
      loanAmount: 0,
      length: 0,
      interest: 0,
    },
    {
      loanAmount: 0,
      length: 0,
      interest: 0,
    },
    {
      loanAmount: 0,
      length: 0,
      interest: 0,
    },
    {
      loanAmount: 0,
      length: 0,
      interest: 0,
    },
    {
      loanAmount: 0,
      length: 0,
      interest: 0,
    },
    {
      loanAmount: 0,
      length: 0,
      interest: 0,
    },
  ],
};
