import fs from 'node:fs';
import { color, renderTable } from '../ui/table.js';

export function printResult(result, { flags, argv }) {
  const json = Boolean(flags.json || flags.j);
  const dumb = Boolean(flags['dumb-json'] || flags.dj);
  const quiet = Boolean(flags.quiet || flags.q);
  const noColor = Boolean(flags['no-color']);

  if (quiet && result.success) {
    if (flags.save) writeFile(flags.save, JSON.stringify(result.data));
    return;
  }

  if (!result.success) {
    process.stderr.write(color(`Error [${result.error?.code}] ${result.error?.message}\n`, 'red', !noColor));
    process.exitCode = 1;
    return;
  }

  let output = '';
  if (json || dumb) {
    output = dumb ? JSON.stringify(result.data) : JSON.stringify(result.data, null, 2);
  } else if (Array.isArray(result.data)) {
    output = renderTable(result.data);
  } else if (result.data && typeof result.data === 'object') {
    output = JSON.stringify(result.data, null, 2);
  } else {
    output = String(result.data ?? '');
  }

  if (flags.save) {
    writeFile(flags.save, output);
    if (!quiet) process.stdout.write(color(`saved -> ${flags.save}\n`, 'dim', !noColor));
    return;
  }
  process.stdout.write(output + '\n');
}

function writeFile(path, content) {
  fs.writeFileSync(path, content);
}
