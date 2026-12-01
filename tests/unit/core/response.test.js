import { describe, expect, it } from 'vitest';
import { BaseProvider } from '../../../src/core/base-provider.js';

class StubProvider extends BaseProvider {}

describe('base provider response', () => {
  it('builds success envelope', () => {
    const p = new StubProvider();
    const res = p._ok({ a: 1 });
    expect(res.success).toBe(true);
    expect(res.status).toBe(200);
    expect(res.author).toBe('zhadevv');
    expect(res.error).toBeNull();
    expect(res.meta.changelog).toContain('github.com');
    expect(res.meta.pagination.type).toBe('none');
    expect(res.meta.timing.durationMs).toBeGreaterThanOrEqual(0);
  });

  it('builds error envelope', () => {
    const p = new StubProvider();
    const res = p._error({ status: 429, code: 'RATE_LIMITED', message: 'limited' });
    expect(res.success).toBe(false);
    expect(res.data).toBeNull();
    expect(res.error.code).toBe('RATE_LIMITED');
    expect(res.error.githubIssue).toContain('github.com');
  });

  it('builds offset pagination', () => {
    const p = new StubProvider();
    const pag = p._offsetPagination({ page: 2, perPage: 20, totalItems: 200 });
    expect(pag.type).toBe('offset');
    expect(pag.totalPages).toBe(10);
    expect(pag.hasNext).toBe(true);
    expect(pag.hasPrev).toBe(true);
  });
});
