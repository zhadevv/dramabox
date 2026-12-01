import NodeCache from 'node-cache';
import { config } from './config.js';

export class Cache {
  constructor({ ttl = config.cacheTTL } = {}) {
    this.store = new NodeCache({
      stdTTL: ttl,
      checkperiod: 60,
      useClones: false
    });
    this.ttl = ttl;
  }

  key(prefix, ...parts) {
    return `${prefix}_${parts.join('_')}`;
  }

  get(key) {
    return this.store.get(key);
  }

  set(key, value, ttl = this.ttl) {
    return this.store.set(key, value, ttl);
  }

  del(key) {
    return this.store.del(key);
  }

  flush() {
    this.store.flushAll();
  }

  stats() {
    return this.store.getStats();
  }
}
