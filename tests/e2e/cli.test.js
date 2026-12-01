import { describe, expect, it } from 'vitest';
import { execFile } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const cli = path.join(root, 'bin', 'zdb.js');

function run(args, timeoutMs = 60000) {
  return new Promise((resolve) => {
    execFile(process.execPath, [cli, ...args], { timeout: timeoutMs }, (error, stdout, stderr) => {
      resolve({ code: error ? error.code ?? 1 : 0, stdout: String(stdout), stderr: String(stderr) });
    });
  });
}

describe('cli e2e', () => {
  it('prints version', async () => {
    const r = await run(['--version']);
    expect(r.code).toBe(0);
    expect(r.stdout.trim()).toMatch(/^0\.0\./);
  });

  it('prints help', async () => {
    const r = await run(['--help']);
    expect(r.code).toBe(0);
    expect(r.stdout).toContain('zdb <mode> <provider>');
  });

  it('lists providers', async () => {
    const r = await run(['list']);
    expect(r.code).toBe(0);
    const parsed = JSON.parse(r.stdout);
    expect(parsed.providers.map((p) => p.id)).toEqual(expect.arrayContaining(['dramabox', 'webfic']));
  });

  it('runs web dramabox genre-list live', async () => {
    const r = await run(['web', 'dramabox', 'genre-list', '--lang=in', '--dumb-json']);
    expect(r.code).toBe(0);
    const data = JSON.parse(r.stdout);
    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBeGreaterThan(0);
  }, 90000);

  it('runs web webfic genre-list live', async () => {
    const r = await run(['web', 'webfic', 'genre-list', '--lang=in', '--dumb-json']);
    expect(r.code).toBe(0);
    const data = JSON.parse(r.stdout);
    expect(Array.isArray(data)).toBe(true);
  }, 90000);
});
