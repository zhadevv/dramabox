const COLORS = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  dim: '\x1b[2m'
};

export function color(text, name, enabled = true) {
  return enabled ? `${COLORS[name] || ''}${text}${COLORS.reset}` : text;
}

export function banner(version) {
  return `zhadev-dramabox v${version} (zdb)`;
}

export function renderTable(rows) {
  if (!rows || !rows.length) return '(empty)';
  const keys = Object.keys(rows[0]);
  const widths = keys.map((k) => Math.max(k.length, ...rows.map((r) => String(r[k] ?? '').length)));
  const line = (cells) => cells.map((c, i) => String(c).padEnd(widths[i])).join('  ');
  const out = [line(keys), widths.map(() => '-'.repeat(0))];
  for (const row of rows) out.push(line(keys.map((k) => row[k] ?? '')));
  return out.join('\n');
}
