import { TaxOffRampService } from '../services/taxOffRamp';

describe('TaxOffRampService', () => {
  const config = {
    authority: 'tax-authority-us',
    fiatAnchor: 'anchor-us',
    region: 'US',
    supportedCurrencies: ['USD', 'EUR'],
  };

  let service: TaxOffRampService;

  beforeEach(() => {
    service = new TaxOffRampService(config);
  });

  describe('validateCurrency', () => {
    it('should validate supported currencies', async () => {
      expect(await service.validateCurrency('USD')).toBe(true);
      expect(await service.validateCurrency('EUR')).toBe(true);
    });

    it('should reject unsupported currencies', async () => {
      expect(await service.validateCurrency('GBP')).toBe(false);
      expect(await service.validateCurrency('JPY')).toBe(false);
    });
  });

  describe('settleTaxPayment', () => {
    it('should settle valid payment', async () => {
      const result = await service.settleTaxPayment(
        'GDZST3XVCDTUJ76ZAV2HA72KYZNWF5NFVHHH5GW6DZKMHCL63SJRN2U',
        '100',
        'USD'
      );

      expect(result).toMatch(/^settlement-\d+-GDZST3XVC$/);
    });

    it('should reject invalid currency', async () => {
      expect(
        service.settleTaxPayment(
          'GDZST3XVCDTUJ76ZAV2HA72KYZNWF5NFVHHH5GW6DZKMHCL63SJRN2U',
          '100',
          'GBP'
        )
      ).rejects.toThrow();
    });
  });

  describe('getOffRampStatus', () => {
    it('should return pending status', async () => {
      const status = await service.getOffRampStatus(
        'GDZST3XVCDTUJ76ZAV2HA72KYZNWF5NFVHHH5GW6DZKMHCL63SJRN2U',
        'settlement-123-ABC'
      );

      expect(status.status).toBe('PENDING_AUTHORITY_REVIEW');
      expect(status.timestamp).toBeGreaterThan(0);
    });
  });
});
