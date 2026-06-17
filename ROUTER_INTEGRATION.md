# Router Integration Guide

## Linking to AutoFi Reward Router

This compliance engine connects to the main `autofi-reward-router` repository (from [StellarFlow-Lab](https://github.com/orgs/StellarFlow-Lab/repositories)) through two mechanisms:

### 1. **Cross-Contract Calls (On-Chain)**
The Soroban smart contract (`ComplianceEscrow`) can be invoked directly by the main router contract:

```rust
// From router contract
let compliance_contract = Address::from_contract_id(&compliance_contract_id);
compliance_contract.invoke(
    &env,
    &Symbol::new(&env, "credit_escrow"),
    &(developer_address, withholding_amount, tax_authority)
);
```

### 2. **Webhook Integration (Off-Chain)**
The compliance engine runs a webhook server that listens for payment events from the router:

**Setup:**
1. Set environment variables:
```bash
AUTOFI_REWARD_ROUTER_CONTRACT_ID=CXXXXXX
COMPLIANCE_ESCROW_CONTRACT_ID=CXXXXXX
WEBHOOK_SECRET=your-secret-key
WEBHOOK_PORT=3001
SOROBAN_RPC_URL=https://soroban-testnet.stellar.org
```

2. Start the server:
```bash
yarn start
```

3. Register the webhook with the reward router (from `autofi-reward-router` repo):
```bash
curl -X POST https://autofi-reward-router.example.com/register-webhook \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://your-compliance-engine.com/compliance/webhook",
    "events": ["reward.distributed"]
  }'
```

### 3. **Webhook Payload Format**
The reward router sends events to `/compliance/webhook`:

```json
{
  "event": "reward.distributed",
  "data": {
    "developerAddress": "GXXXXXX",
    "grossPayoutAmount": "1000",
    "withholdingPct": 20,
    "currencySymbol": "USD"
  },
  "signature": "hmac-sha256-signature",
  "timestamp": 1718641637000
}
```

## File Structure

```
src/
├── integrations/
│   ├── walletRouterClient.ts    # Client for router contract
│   └── webhookListener.ts       # Webhook handler
├── config/
│   └── router.config.ts         # Configuration
└── server.ts                    # Express webhook server
```

## Health Check

```bash
curl http://localhost:3001/health
```

Response:
```json
{
  "status": "healthy",
  "router": "CXXXXXX",
  "timestamp": "2026-06-17T16:47:00.000Z"
}
```
