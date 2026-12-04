import { request } from 'undici';
import { HttpsProxyAgent } from 'https-proxy-agent';
import { SocksProxyAgent } from 'socks-proxy-agent';
import zlib from 'node:zlib';
import { config } from '../config.js';
import { logger } from '../logger.js';

function decodeBody(buffer, encoding) {
  const enc = String(encoding || '').toLowerCase();
  try {
    if (enc.includes('br')) return zlib.brotliDecompressSync(buffer);
    if (enc.includes('gzip')) return zlib.gunzipSync(buffer);
    if (enc.includes('deflate')) return zlib.inflateSync(buffer);
  } catch {
    // fallback raw
  }
  return buffer;
}

async function readBody(raw) {
  const chunks = [];
  for await (const chunk of raw) {
    chunks.push(Buffer.from(chunk));
  }
  return Buffer.concat(chunks);
}

let lastRequestTime = 0;

async function applyRateLimit() {
  const now = Date.now();
  const elapsed = now - lastRequestTime;
  if (elapsed < config.requestDelay) {
    await new Promise((resolve) => setTimeout(resolve, config.requestDelay - elapsed));
  }
  lastRequestTime = Date.now();
}

function buildDispatcher(proxyUrl) {
  if (!proxyUrl) return undefined;
  if (proxyUrl.startsWith('socks')) {
    return new SocksProxyAgent(proxyUrl);
  }
  if (proxyUrl.startsWith('http')) {
    return new HttpsProxyAgent(proxyUrl);
  }
  return undefined;
}

export { buildDispatcher };

export async function httpRequest(url, options = {}) {
  await applyRateLimit();
  const method = options.method || 'GET';
  const headers = { 'user-agent': config.userAgent, ...(options.headers || {}) };
  const dispatcher = buildDispatcher(options.proxy || config.proxy);
  const timeout = options.timeout || config.timeout;

  let lastError = null;
  const attempts = Math.max(1, options.retries ?? config.maxRetries + 1);
  let currentUrl = url;
  for (let attempt = 0; attempt < attempts; attempt++) {
    try {
      let redirects = 0;
      let raw;
      let target = currentUrl;
      for (;;) {
        raw = await request(target, {
          method,
          headers,
          body: options.body,
          dispatcher,
          headersTimeout: timeout,
          bodyTimeout: timeout
        });
        if (raw.statusCode >= 300 && raw.statusCode < 400 && raw.headers.location && redirects < 5) {
          const nextUrl = new URL(raw.headers.location, target).href;
          target = nextUrl;
          redirects++;
          await raw.body.dump();
          continue;
        }
        break;
      }
      const text = decodeBody(await readBody(raw.body), raw.headers['content-encoding']).toString('utf8');
      if (raw.statusCode >= 400) {
        const err = new Error(`HTTP ${raw.statusCode}: ${text.slice(0, 200)}`);
        err.statusCode = raw.statusCode;
        throw err;
      }
      return { statusCode: raw.statusCode, headers: raw.headers, body: text };
    } catch (error) {
      lastError = error;
      if (attempt < attempts - 1) {
        const wait = 500 * (attempt + 1);
        logger.debug(`retry ${url} in ${wait}ms: ${error.message}`);
        await new Promise((resolve) => setTimeout(resolve, wait));
      }
    }
  }
  throw lastError;
}

export async function httpJson(url, options = {}) {
  const response = await httpRequest(url, options);
  return JSON.parse(response.body);
}
