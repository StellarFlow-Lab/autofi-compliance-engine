use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, Map, Vec};

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct EscrowLedger {
    pub total_withheld: u128,
    pub compliance_tier: u32,
    pub tax_authority_id: Vec<u8>,
}

#[contract]
pub struct ComplianceEscrow;

#[contractimpl]
impl ComplianceEscrow {
    pub fn credit_escrow(env: Env, developer: Address, amount: u128, authority: Vec<u8>) {
        developer.require_auth();
        
        let mut ledger: Map<Address, EscrowLedger> = env.storage()
            .persistent()
            .get(&"LEDGER")
            .unwrap_or_else(|| Map::new(&env));
        
        let mut current_record = ledger
            .get(developer.clone())
            .unwrap_or(EscrowLedger {
                total_withheld: 0,
                compliance_tier: 1,
                tax_authority_id: authority,
            });

        current_record.total_withheld += amount;
        ledger.set(developer, current_record);
        env.storage().persistent().set(&"LEDGER", &ledger);
    }

    pub fn release_to_authority(
        env: Env,
        clearing_agent: Address,
        developer: Address,
        amount: u128,
    ) {
        clearing_agent.require_auth();
        
        let mut ledger: Map<Address, EscrowLedger> = env.storage()
            .persistent()
            .get(&"LEDGER")
            .expect("Ledger uninitialized");
        
        let mut record = ledger
            .get(developer.clone())
            .expect("No escrow entry found");
        
        if record.total_withheld < amount {
            panic!("Requested settlement amount exceeds available escrow balance");
        }

        record.total_withheld -= amount;
        ledger.set(developer, record);
        env.storage().persistent().set(&"LEDGER", &ledger);
    }

    pub fn get_escrow(env: Env, developer: Address) -> Option<EscrowLedger> {
        let ledger: Map<Address, EscrowLedger> = env.storage()
            .persistent()
            .get(&"LEDGER")
            .unwrap_or_else(|| Map::new(&env));
        
        ledger.get(developer)
    }
}
