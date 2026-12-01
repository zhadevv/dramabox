const LEVELS = { debug: 10, info: 20, warn: 30, error: 40 };

function write(level, ...args) {
  const lvl = LEVELS[level] ?? 20;
  const current = LEVELS[globalThis.__ZDB_LOG_LEVEL__ || process.env.LOG_LEVEL || 'info'] ?? 20;
  if (lvl < current) return;
  const time = new Date().toISOString();
  process.stderr.write(`[${time}] ${level.toUpperCase()} ${args.map((a) => (typeof a === 'string' ? a : JSON.stringify(a))).join(' ')}\n`);
}

export const logger = {
  debug: (...a) => write('debug', ...a),
  info: (...a) => write('info', ...a),
  warn: (...a) => write('warn', ...a),
  error: (...a) => write('error', ...a),
  setLevel(level) {
    globalThis.__ZDB_LOG_LEVEL__ = level;
  }
};
