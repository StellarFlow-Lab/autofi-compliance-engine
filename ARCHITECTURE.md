# Architecture Overview

## System Design

The AutoFi Compliance Engine is built on a microservices-ready architecture with clear separation of concerns:

```
┌─────────────────────────────────────────────────────────┐
│           autofi-reward-router (External)               │
└────────────────────┬────────────────────────────────────┘
                     │
                     │ Webhook Event: reward.distributed
                     ▼
         ┌───────────────────────────┐
         │   Express Webhook Server   │
         │   (src/server.ts)         │
         └────────────┬──────────────┘
                      │
        ┌─────────────┴─────────────┐
        │                           │
        ▼                           ▼
    ┌─────────────┐         ┌──────────────┐
    │  Validator  │         │   Logger     │
    │  (Utils)    │         │   (Utils)    │
    └─────────────┘         └──────────────┘
        │                           │
        └─────────────┬─────────────┘
                      │
                      ▼
    ┌──────────────────────────────────┐
    │  handleComplianceIngestion()      │
    │  (src/index.ts)                  │
    └────────────┬─────────────────────┘
                 │
        ┌────────┴────────┐
        │                 │
        ▼                 ▼
  ┌──────────────┐  ┌──────────────┐
  │  Statement   │  │  Tax OffRamp │
  │  Generator   │  │  Service     │
  └─────┬────────┘  └──────┬───────┘
        │                  │
        └────────┬─────────┘
                 │
                 ▼
    ┌────────────────────────────┐
    │  Soroban Smart Contract     │
    │  (ComplianceEscrow)         │
    │  - credit_escrow()          │
    │  - release_to_authority()   │
    │  - get_escrow()             │
    └────────────────────────────┘
```

## Layer Structure

### 1. **Webhook Entry Layer** (`src/server.ts`)
- Express.js HTTP server
- Routes incoming events from reward router
- Signature verification for security
- Error handling and response formatting

### 2. **Orchestration Layer** (`src/index.ts`)
- Coordinates compliance processing
- Validates inputs
- Logs operations
- Delegates to specialized services

### 3. **Service Layer** (`src/services/`)
- **Statement Generation**: Creates cryptographic proofs
- **Tax Off-Ramp**: Handles settlement to tax authorities

### 4. **Integration Layer** (`src/integrations/`)
- **Wallet Router Client**: Cross-contract communication
- **Webhook Listener**: Event subscription and handling

### 5. **Utility Layer** (`src/utils/`)
- **Validators**: Input validation rules
- **Logger**: Structured logging
- **Cache**: In-memory caching with TTL
- **Constants**: Application configuration
- **Errors**: Custom exception classes

### 6. **Smart Contract Layer** (`contracts/compliance_escrow/`)
- Immutable on-chain storage
- Authorization checks
- Escrow management logic

## Data Flow Sequence

```
1. Reward Distribution Event
   └─> POST /compliance/webhook

2. Webhook Reception
   └─> Signature Verification
       └─> Parse Payload

3. Compliance Ingestion
   └─> Validate Inputs
       └─> Log Operation
           └─> Generate Statement

4. Smart Contract Execution
   └─> Lock Funds in Escrow
       └─> Update Ledger
           └─> Return Proof

5. Response & Logging
   └─> Send Acknowledgment
       └─> Store Receipt
           └─> Complete
```

## Error Handling

Custom error hierarchy:
- `ComplianceError` (base)
  - `ValidationError` - Invalid input
  - `EscrowError` - Smart contract issues
  - `WebhookError` - Webhook processing errors

## Caching Strategy

- **In-Memory Cache** with TTL
- Statement proofs cached for 1 hour
- Reduces computation for duplicate requests
- Automatic expiration

## Security Measures

1. **Input Validation** - All external inputs validated
2. **Webhook Signing** - HMAC verification
3. **Authorization** - Smart contract `require_auth()`
4. **Immutable Ledger** - On-chain storage
5. **Type Safety** - Full TypeScript strict mode

## Scalability Considerations

- **Stateless Design** - Horizontal scaling ready
- **External Cache** - Redis support easily added
- **Event Queue** - Message broker integration ready
- **Async Processing** - Non-blocking operations

## Testing Strategy

- **Unit Tests** - Service and utility testing
- **Integration Tests** - Webhook and contract interaction
- **E2E Tests** - Full flow verification

## Deployment Architecture

```
Docker Container
├── Node.js Runtime
├── Express Server
├── TypeScript Services
└── Environment Config

Kubernetes Ready
├── Service definitions
├── ConfigMaps for configuration
└── Secrets for sensitive data
```
