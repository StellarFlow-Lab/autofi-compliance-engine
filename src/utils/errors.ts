/**
 * Error handling for compliance operations
 */
export class ComplianceError extends Error {
  constructor(public code: string, message: string) {
    super(message);
    this.name = 'ComplianceError';
  }
}

export class ValidationError extends ComplianceError {
  constructor(message: string) {
    super('VALIDATION_ERROR', message);
    this.name = 'ValidationError';
  }
}

export class EscrowError extends ComplianceError {
  constructor(message: string) {
    super('ESCROW_ERROR', message);
    this.name = 'EscrowError';
  }
}

export class WebhookError extends ComplianceError {
  constructor(message: string) {
    super('WEBHOOK_ERROR', message);
    this.name = 'WebhookError';
  }
}
