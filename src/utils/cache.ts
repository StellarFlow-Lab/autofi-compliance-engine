/**
 * Cache utility for storing compliance data
 */
export class ComplianceCache {
  private cache: Map<string, { value: unknown; ttl: number }>;

  constructor() {
    this.cache = new Map();
  }

  set(key: string, value: unknown, ttlSeconds: number = 3600): void {
    const ttl = Date.now() + ttlSeconds * 1000;
    this.cache.set(key, { value, ttl });
  }

  get(key: string): unknown {
    const item = this.cache.get(key);
    if (!item) return null;

    if (Date.now() > item.ttl) {
      this.cache.delete(key);
      return null;
    }

    return item.value;
  }

  has(key: string): boolean {
    return this.get(key) !== null;
  }

  delete(key: string): void {
    this.cache.delete(key);
  }

  clear(): void {
    this.cache.clear();
  }

  size(): number {
    return this.cache.size;
  }
}

export const complianceCache = new ComplianceCache();
