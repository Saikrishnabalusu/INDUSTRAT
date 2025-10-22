export interface FundTransferDetails {
  firm_name: string;
  funds_from: number;
  funds_to: number;
}

export const STATIC_FUND_TRANSFER_DETAILS: FundTransferDetails[] = [
  { firm_name: 'Firm 1', funds_from: 1000, funds_to: 0 },
];
