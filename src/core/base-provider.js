import { randomUUID } from 'node:crypto';
import { config } from './config.js';
import { Cache } from './cache.js';
import { logger } from './logger.js';

const CHANGELOG_URL = 'https://github.com/zhadevv/dramabox/blob/main/CHANGELOG.md';

export class BaseProvider {
  constructor(options = {}) {
    this.language = options.language || config.defaultLanguage;
    this.timeout = options.timeout || config.timeout;
    this.proxy = options.proxy || config.proxy;
    this.cookie = options.cookie || '';
    this.cache = new Cache({ ttl: options.cacheTTL || config.cacheTTL });
    this.verbose = Boolean(options.verbose);
  }

  _respond({ success = true, status = 200, data = null, error = null, message = null, pagination = { type: 'none' }, cache = { hit: false, ttlSeconds: 0, etag: null }, receivedAt = Date.now() }) {
    const processedAt = Date.now();
    return {
      success,
      status,
      author: 'zhadevv',
      data,
      error,
      meta: {
        msg: message,
        requestId: `req_${randomUUID().slice(0, 8)}`,
        timing: {
          receivedAt: new Date(receivedAt).toISOString(),
          processedAt: new Date(processedAt).toISOString(),
          durationMs: processedAt - receivedAt
        },
        cache,
        pagination,
        changelog: CHANGELOG_URL
      }
    };
  }

  _ok(data, options = {}) {
    return this._respond({ data, ...options });
  }

  _error({ status = 500, code = 'INTERNAL_ERROR', message = 'Something went wrong. Please try again later.', target = null, details = [] }) {
    return this._respond({
      success: false,
      status,
      data: null,
      message,
      error: {
        code,
        message,
        target,
        details,
        traceId: `trc_${randomUUID().slice(0, 12)}`,
        githubIssue: 'https://github.com/zhadevv/dramabox/issues'
      }
    });
  }

  _offsetPagination({ page = 1, perPage = 20, totalItems = 0 }) {
    const pages = perPage > 0 ? Math.max(1, Math.ceil(totalItems / perPage)) : 1;
    return {
      type: 'offset',
      page,
      perPage,
      pageSize: perPage,
      limit: perPage,
      totalItems,
      totalPages: pages,
      offset: (page - 1) * perPage,
      hasNext: page < pages,
      hasPrev: page > 1,
      nextPage: page < pages ? page + 1 : null,
      prevPage: page > 1 ? page - 1 : null
    };
  }

  _cacheGet(key) {
    return this.cache.get(key);
  }

  _cacheSet(key, value, ttl) {
    this.cache.set(key, value, ttl);
  }

  _log(...args) {
    if (this.verbose) logger.debug(...args);
  }
}
