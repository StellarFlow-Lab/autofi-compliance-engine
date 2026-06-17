/**
 * Payload received from autofi-reward-router
 */
export interface CoreWalletPayload {
  developerAddress: string;
  grossPayoutAmount: string;
  withholdingPct: number;
  currencySymbol: string;
}

/**
 * Escrow record stored on-chain
 */
export interface EscrowRecord {
  developer: string;
  amountEscrowed: string;
  assetCode: string;
  timestamp: number;
}

/**
 * Cryptographically signed compliance statement
 */
export interface ComplianceStatement {
  issuanceTimestamp: number;
  issuer: string;
  subjectDeveloper: string;
  withheldQuantum: string;
  denominatedAsset: string;
  regulatoryStatus: string;
}

/**
 * Tax off-ramp configuration
 */
export interface TaxOffRampConfig {
  authority: string;
  fiatAnchor: string;
  region: string;
  supportedCurrencies: string[];
}
