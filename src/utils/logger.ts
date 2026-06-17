/**
 * Simple logging utility for compliance engine
 */
export class Logger {
  private context: string;

  constructor(context: string) {
    this.context = context;
  }

  info(message: string, data?: Record<string, unknown>): void {
    console.log(`[${this.context}] INFO: ${message}`, data || '');
  }

  error(message: string, error?: Error): void {
    console.error(`[${this.context}] ERROR: ${message}`, error?.message || '');
  }

  warn(message: string, data?: Record<string, unknown>): void {
    console.warn(`[${this.context}] WARN: ${message}`, data || '');
  }

  debug(message: string, data?: Record<string, unknown>): void {
    if (process.env.DEBUG) {
      console.debug(`[${this.context}] DEBUG: ${message}`, data || '');
    }
  }
}

export const createLogger = (context: string): Logger => new Logger(context);
