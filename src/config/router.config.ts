export const routerConfig = {
  // Main AutoFi Reward Router contract (from autofi-reward-router repo)
  mainRouterContractId: process.env.AUTOFI_REWARD_ROUTER_CONTRACT_ID || '',
  mainRouterRepoUrl: 'https://github.com/StellarFlow-Lab/autofi-reward-router',
  organizationUrl: 'https://github.com/orgs/StellarFlow-Lab/repositories',
  
  // Compliance Engine cross-contract invocation settings
  complianceEscrowContractId: process.env.COMPLIANCE_ESCROW_CONTRACT_ID || '',
  
  // Webhook configuration
  webhookSecret: process.env.WEBHOOK_SECRET || 'dev-secret',
  webhookPort: parseInt(process.env.WEBHOOK_PORT || '3001'),
  webhookPath: '/compliance/webhook',
  
  // Default withholding percentage
  defaultWithholdingPct: 20,
  
  // Network settings
  sorobanNetwork: process.env.SOROBAN_NETWORK || 'testnet',
  sorobanRpcUrl: process.env.SOROBAN_RPC_URL || 'https://soroban-testnet.stellar.org',
};
