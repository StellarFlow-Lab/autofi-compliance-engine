import { validateCoreWalletPayload, validateAddress, validateAmount } from '../utils/validators';
import { ValidationError } from '../utils/errors';

describe('Validators', () => {
  describe('validateAddress', () => {
    it('should validate correct Stellar addresses', () => {
      expect(validateAddress('GDZST3XVCDTUJ76ZAV2HA72KYZNWF5NFVHHH5GW6DZKMHCL63SJRN2U')).toBe(true);
    });

    it('should reject invalid addresses', () => {
      expect(validateAddress('invalid')).toBe(false);
    });
  });

  describe('validateAmount', () => {
    it('should validate positive amounts', () => {
      expect(validateAmount('100')).toBe(true);
      expect(validateAmount('0.50')).toBe(true);
    });

    it('should reject negative amounts', () => {
      expect(validateAmount('-100')).toBe(false);
    });

    it('should reject non-numeric values', () => {
      expect(validateAmount('abc')).toBe(false);
    });
  });

  describe('validateCoreWalletPayload', () => {
    const validPayload = {
      developerAddress: 'GDZST3XVCDTUJ76ZAV2HA72KYZNWF5NFVHHH5GW6DZKMHCL63SJRN2U',
      grossPayoutAmount: '1000',
      withholdingPct: 20,
      currencySymbol: 'USD',
    };

    it('should accept valid payloads', () => {
      expect(() => validateCoreWalletPayload(validPayload)).not.toThrow();
    });

    it('should reject missing developer address', () => {
      expect(() =>
        validateCoreWalletPayload({ ...validPayload, developerAddress: '' })
      ).toThrow(ValidationError);
    });

    it('should reject invalid amount', () => {
      expect(() =>
        validateCoreWalletPayload({ ...validPayload, grossPayoutAmount: 'abc' })
      ).toThrow(ValidationError);
    });

    it('should reject negative amount', () => {
      expect(() =>
        validateCoreWalletPayload({ ...validPayload, grossPayoutAmount: '-100' })
      ).toThrow(ValidationError);
    });

    it('should reject invalid withholding percentage', () => {
      expect(() =>
        validateCoreWalletPayload({ ...validPayload, withholdingPct: 150 })
      ).toThrow(ValidationError);
    });
  });
});
