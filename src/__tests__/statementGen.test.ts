import { generateSignedStatement, generateStatementMetadata } from '../services/statementGen';

describe('Statement Generation', () => {
  const testData = {
    developer: 'GDZST3XVCDTUJ76ZAV2HA72KYZNWF5NFVHHH5GW6DZKMHCL63SJRN2U',
    amount: '500',
    asset: 'USD',
  };

  describe('generateSignedStatement', () => {
    it('should generate valid proof hash', async () => {
      const hash = await generateSignedStatement(testData.developer, testData.amount, testData.asset);

      expect(hash).toMatch(/^autofi-proof-0x[a-f0-9]{64}$/);
    });

    it('should generate consistent hash for same input', async () => {
      const hash1 = await generateSignedStatement(testData.developer, testData.amount, testData.asset);
      const hash2 = await generateSignedStatement(testData.developer, testData.amount, testData.asset);

      expect(hash1).toBe(hash2);
    });

    it('should generate different hash for different input', async () => {
      const hash1 = await generateSignedStatement(testData.developer, '500', testData.asset);
      const hash2 = await generateSignedStatement(testData.developer, '600', testData.asset);

      expect(hash1).not.toBe(hash2);
    });
  });

  describe('generateStatementMetadata', () => {
    it('should generate valid metadata object', async () => {
      const metadata = await generateStatementMetadata(testData.developer, testData.amount, testData.asset);

      expect(metadata.subjectDeveloper).toBe(testData.developer);
      expect(metadata.withheldQuantum).toBe(testData.amount);
      expect(metadata.denominatedAsset).toBe(testData.asset);
      expect(metadata.regulatoryStatus).toBe('ESCROWED_ON_CHAIN');
      expect(metadata.issuer).toBe('AutoFi Compliance Engine Protocol v1');
    });

    it('should set timestamp', async () => {
      const before = Date.now();
      const metadata = await generateStatementMetadata(testData.developer, testData.amount, testData.asset);
      const after = Date.now();

      expect(metadata.issuanceTimestamp).toBeGreaterThanOrEqual(before);
      expect(metadata.issuanceTimestamp).toBeLessThanOrEqual(after);
    });
  });
});
