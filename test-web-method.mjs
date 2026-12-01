import { DramaboxScraper } from './src/index.js';

const s = new DramaboxScraper({ lang: 'in', timeout: 15000 });

const tests = [
    ['langList()', () => s.langList()],
    ['home("in")', () => s.home('in')],
    ['genreList("in")', () => s.genreList('in')],
    ['genre(0,1,"in")', () => s.genre(0, 1, 'in')],
    ['channel("must-sees",1,"in")', () => s.channel('must-sees', 1, 'in')],
    ['search("cinta",1,"in")', () => s.search('cinta', 1, 'in')],
    ['cast(20835,1,"in")', () => s.cast(20835, 1, 'in')],
    ['info(41000109100,"in")', () => s.info(41000109100, 'in')],
    ['stream(41000109100,1,"in")', () => s.stream(41000109100, 1, 'in')],
];

function shape(v, depth = 0) {
    if (v === null || v === undefined) return String(v);
    if (Array.isArray(v)) return `Array(${v.length})`;
    if (typeof v === 'object') {
        if (depth > 2) return 'obj';
        const keys = Object.keys(v).slice(0, 8);
        const kv = keys.map(k => `${k}:${shape(v[k], depth + 1)}`).join(', ');
        return `{${kv}}`;
    }
    return `${typeof v}:${String(v).slice(0, 40)}`;
}

for (const [name, fn] of tests) {
    const t0 = Date.now();
    try {
        const r = await fn();
        const ms = Date.now() - t0;
        console.log(`[${ms > 5000 ? 'SLOW' : 'ok'}] ${ms}ms  ${name.padEnd(30)} success=${r.success} data=${shape(r.data)}`);
        if (r.message) console.log(`      msg: ${r.message.slice(0, 80)}`);
    } catch (e) {
        console.log(`[THROW] ${name}: ${e.message.slice(0, 100)}`);
    }
}
