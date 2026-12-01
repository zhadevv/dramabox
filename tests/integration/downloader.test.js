import { describe, expect, it, afterAll } from 'vitest';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { Downloader } from '../../src/downloader/index.js';

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'dl-'));

function makeServer(totalBytes) {
  const payload = Buffer.alloc(totalBytes);
  for (let i = 0; i < totalBytes; i++) payload[i] = i % 251;
  return http.createServer((req, res) => {
    const match = /bytes=(\d+)-(\d+)/.exec(req.headers.range || '');
    if (!match) {
      res.writeHead(200, { 'content-length': totalBytes });
      res.end(payload);
      return;
    }
    const start = Number(match[1]);
    const end = Math.min(Number(match[2]), totalBytes - 1);
    res.writeHead(206, {
      'content-length': end - start + 1,
      'content-range': `bytes ${start}-${end}/${totalBytes}`,
      'accept-ranges': 'bytes'
    });
    res.end(payload.subarray(start, end + 1));
  });
}

describe('downloader', () => {
  const server = makeServer(300000);
  let port;

  it('downloads full file via ranges', async () => {
    await new Promise((resolve) => server.listen(0, resolve));
    port = server.address().port;
    const dest = path.join(TMP, 'out.bin');
    const dl = new Downloader({
      url: `http://127.0.0.1:${port}/file.bin`,
      dest,
      chunkSize: 65536
    });
    const progress = [];
    const result = await dl.download({ onProgress: (p) => progress.push(p) });
    expect(result.complete).toBe(true);
    expect(fs.statSync(dest).size).toBe(300000);
    expect(progress.length).toBeGreaterThan(1);
  });

  it('resumes from existing part', async () => {
    const dest = path.join(TMP, 'resume.bin');
    const dl = new Downloader({
      url: `http://127.0.0.1:${port}/file.bin`,
      dest,
      chunkSize: 65536
    });
    fs.writeFileSync(`${dest}.part`, Buffer.alloc(100000));
    const result = await dl.download();
    expect(result.resumed).toBe(true);
    expect(fs.statSync(dest).size).toBe(300000);
  });

  afterAll(() => {
    server.close();
    fs.rmSync(TMP, { recursive: true, force: true });
  });
});
