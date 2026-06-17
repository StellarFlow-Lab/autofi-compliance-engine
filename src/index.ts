import { CoreWalletPayload } from '../types';
import { generateSignedStatement } from '../services/statementGen';
import { TaxOffRampService } from '../services/taxOffRamp';
import { routerConfig } from './config/router.config';
import { validateCoreWalletPayload } from './utils/validators';
import { createLogger } from './utils/logger';

const logger = createLogger('ComplianceEngine');

export async function handleComplianceIngestion(payload: CoreWalletPayload): Promise<void> {
  // Validate payload
  validateCoreWalletPayload(payload);

  const gross = parseFloat(payload.grossPayoutAmount);
  const taxWithheld = (gross * payload.withholdingPct) / 100;
  const netTakeHome = gross - taxWithheld;

  logger.info('Processing compliance ingestion', {
    developer: payload.developerAddress,
    gross,
    withholdingPct: payload.withholdingPct,
  });

  const documentHash = await generateSignedStatement(
    payload.developerAddress,
    taxWithheld.toString(),
    payload.currencySymbol
  );

  logger.info('Compliance processed successfully', {
    developer: payload.developerAddress,
    documentHash,
  });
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
