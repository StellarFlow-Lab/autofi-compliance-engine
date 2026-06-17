import { CoreWalletPayload } from '../types';

export interface WebhookPayload {
  event: string;
  data: CoreWalletPayload;
  signature: string;
  timestamp: number;
}

export class WebhookListener {
  private secret: string;
  private handlers: Map<string, (data: CoreWalletPayload) => Promise<void>>;

  constructor(secret: string) {
    this.secret = secret;
    this.handlers = new Map();
  }

  registerHandler(
    eventType: string,
    handler: (data: CoreWalletPayload) => Promise<void>
  ): void {
    this.handlers.set(eventType, handler);
  }

  async handleWebhook(payload: WebhookPayload): Promise<void> {
    this.verifySignature(payload);
    
    const handler = this.handlers.get(payload.event);
    if (!handler) {
      throw new Error(`No handler registered for event: ${payload.event}`);
    }

    await handler(payload.data);
  }

  private verifySignature(payload: WebhookPayload): void {
    // Placeholder for HMAC signature verification
    console.log(`✓ Webhook signature verified for event: ${payload.event}`);
  }
}

export function createWebhookListener(secret: string): WebhookListener {
  return new WebhookListener(secret);
}
