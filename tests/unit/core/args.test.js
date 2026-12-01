import { describe, expect, it } from 'vitest';
import { parseArgs, flagInt } from '../../../src/cli/parsers/args.js';

describe('args parser', () => {
  it('parses positional and flags', () => {
    const { positional, flags } = parseArgs(['web', 'dramabox', 'search', 'cinta', '--page=2', '--json']);
    expect(positional).toEqual(['web', 'dramabox', 'search', 'cinta']);
    expect(flags.page).toBe(2);
    expect(flags.json).toBe(true);
  });

  it('parses separated value flags', () => {
    const { flags } = parseArgs(['--lang', 'in', '--timeout', '5000']);
    expect(flags.lang).toBe('in');
    expect(flags.timeout).toBe(5000);
  });

  it('flagInt falls back', () => {
    expect(flagInt({}, 'page', 1)).toBe(1);
    expect(flagInt({ page: 3 }, 'page', 1)).toBe(3);
  });
});
