/**
 * Validation utilities for compliance payloads
 */
import { CoreWalletPayload } from '../types';
import { ValidationError } from './errors';

export function validateCoreWalletPayload(payload: CoreWalletPayload): void {
  if (!payload.developerAddress) {
    throw new ValidationError('Developer address is required');
  }

  if (!payload.grossPayoutAmount || isNaN(parseFloat(payload.grossPayoutAmount))) {
    throw new ValidationError('Gross payout amount must be a valid number');
  }

  if (parseFloat(payload.grossPayoutAmount) < 0) {
    throw new ValidationError('Gross payout amount cannot be negative');
  }

  if (payload.withholdingPct < 0 || payload.withholdingPct > 100) {
    throw new ValidationError('Withholding percentage must be between 0 and 100');
  }

  if (!payload.currencySymbol) {
    throw new ValidationError('Currency symbol is required');
  }
}

export function validateAddress(address: string): boolean {
  return address.length > 0 && address.startsWith('G');
}

export function validateAmount(amount: string): boolean {
  const num = parseFloat(amount);
  return !isNaN(num) && num >= 0;
}
