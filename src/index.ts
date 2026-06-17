import { CoreWalletPayload } from '../types';
import { generateSignedStatement } from '../services/statementGen';
import { TaxOffRampService } from '../services/taxOffRamp';
import { routerConfig } from './config/router.config';

export async function handleComplianceIngestion(payload: CoreWalletPayload): Promise<void> {
  // Validate payload
  if (!payload.developerAddress || parseFloat(payload.grossPayoutAmount) < 0) {
    throw new Error('Invalid payload: missing or invalid fields');
  }

  const gross = parseFloat(payload.grossPayoutAmount);
  const taxWithheld = (gross * payload.withholdingPct) / 100;
  const netTakeHome = gross - taxWithheld;

  console.log(`📊 Processing Compliance Rules for ${payload.developerAddress}:`);
  console.log(`   [Gross Income]: ${gross} ${payload.currencySymbol}`);
  console.log(`   [Tax Allocation Escrowed]: ${taxWithheld} ${payload.currencySymbol}`);
  console.log(`   [Net Liquid Dispatched]: ${netTakeHome} ${payload.currencySymbol}`);

  const documentHash = await generateSignedStatement(
    payload.developerAddress,
    taxWithheld.toString(),
    payload.currencySymbol
  );

  console.log(`📝 Cryptographic Tax Audit Receipt created. Hash: ${documentHash}`);
}

export async function initializeOffRamp(region: string): Promise<TaxOffRampService> {
  const config = {
    authority: `tax-authority-${region}`,
    fiatAnchor: `anchor-${region}`,
    region,
    supportedCurrencies: ['USD', 'EUR', 'GBP', 'NGN'],
  };

  return new TaxOffRampService(config);
}

export { handleComplianceIngestion as default };
