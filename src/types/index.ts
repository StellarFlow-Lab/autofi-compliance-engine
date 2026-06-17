export interface CoreWalletPayload {
  developerAddress: string;
  grossPayoutAmount: string;
  withholdingPct: number;
  currencySymbol: string;
}

export interface EscrowRecord {
  developer: string;
  amountEscrowed: string;
  assetCode: string;
  timestamp: number;
}

export interface ComplianceStatement {
  issuanceTimestamp: number;
  issuer: string;
  subjectDeveloper: string;
  withheldQuantum: string;
  denominatedAsset: string;
  regulatoryStatus: string;
}
