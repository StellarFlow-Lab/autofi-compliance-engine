/**
 * Application constants
 */

export const COMPLIANCE_TIERS = {
  INDIVIDUAL: 1,
  SMALL_BUSINESS: 2,
  ENTERPRISE: 3,
} as const;

export const REGULATORY_STATUS = {
  ESCROWED_ON_CHAIN: 'ESCROWED_ON_CHAIN',
  RELEASED_TO_AUTHORITY: 'RELEASED_TO_AUTHORITY',
  SETTLED: 'SETTLED',
  PENDING_REVIEW: 'PENDING_REVIEW',
} as const;

export const SUPPORTED_CURRENCIES = ['USD', 'EUR', 'GBP', 'NGN', 'CAD', 'AUD'];

export const DEFAULT_WITHHOLDING_PERCENTAGES: Record<string, number> = {
  US: 20,
  UK: 25,
  EU: 22,
  NG: 15,
  CA: 20,
  AU: 20,
};

export const MAX_PAYLOAD_SIZE = 1048576; // 1MB
export const WEBHOOK_TIMEOUT_MS = 30000; // 30 seconds
export const CACHE_TTL_SECONDS = 3600; // 1 hour
