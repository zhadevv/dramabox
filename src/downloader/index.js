import { createWriteStream, renameSync, statSync } from 'node:fs';
import { createReadStream, unlink } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { request } from 'undici';
import { config } from '../core/config.js';
import { downloadError } from '../core/error.js';
import { logger } from '../core/logger.js';

function httpHeaders(options) {
  return { 'user-agent': config.userAgent, ...(options.headers || {}) };
}

export class Downloader {
  constructor({ url, dest, chunkSize = config.chunkSize, proxy, timeout = config.timeout } = {}) {
    if (!url || !dest) throw new Error('Downloader requires url and dest');
    this.url = url;
    this.dest = dest;
    this.part = `${dest}.part`;
    this.chunkSize = chunkSize;
    this.proxy = proxy;
    this.timeout = timeout;
    this.received = 0;
    this.total = 0;
  }

  async probe(range = {}) {
    const response = await request(this.url, {
      method: 'HEAD',
      headers: httpHeaders(range),
      headersTimeout: this.timeout,
      bodyTimeout: this.timeout
    });
    const length = Number(response.headers['content-length'] || 0);
    const acceptsRanges = String(response.headers['accept-ranges'] || '').toLowerCase() === 'bytes';
    return { length, acceptsRanges };
  }

  async resumeOffset() {
    try {
      const info = statSync(this.part);
      return info.size;
    } catch {
      return 0;
    }
  }

  async download({ onProgress = () => {}, signal } = {}) {
    const probe = await this.probe();
    if (!probe.length) {
      throw downloadError('Server did not report content-length; range download not possible');
    }
    this.total = probe.length;
    const start = await this.resumeOffset();
    if (start >= probe.length) {
      renameSync(this.part, this.dest);
      return { saved: this.dest, bytes: this.total, resumed: false, complete: true };
    }
    this.received = start;

    const output = createWriteStream(this.part, { flags: 'a' });
    output.setMaxListeners(100);
    let end = start + this.chunkSize - 1;
    const writes = [];
    let cursor = start;
    while (cursor < probe.length) {
      if (end >= probe.length) end = probe.length - 1;
      const bytes = `bytes=${cursor}-${end}`;
      const response = await request(this.url, {
        method: 'GET',
        headers: httpHeaders({ headers: { range: bytes } }),
        headersTimeout: this.timeout,
        bodyTimeout: this.timeout,
        signal
      });
      if (response.statusCode !== 206 && response.statusCode !== 200) {
        throw downloadError(`Unexpected status ${response.statusCode} for range ${bytes}`);
      }
      writes.push(response.body);
      cursor = end + 1;
      end = cursor + this.chunkSize - 1;
      this.received = cursor;
      onProgress({ received: this.received, total: probe.length });
    }

    for (const body of writes) {
      await pipeline(body, output, { end: false });
    }
    output.end();
    await new Promise((resolve, reject) => {
      output.on('finish', resolve);
      output.on('error', reject);
    });
    renameSync(this.part, this.dest);
    return { saved: this.dest, bytes: probe.length, resumed: start > 0, complete: true };
  }

  async cleanup() {
    try {
      await unlink(this.part);
    } catch {
      // ignore
    }
  }

  static async read(file) {
    return createReadStream(file);
  }
}
