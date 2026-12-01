import { WebficScraper } from './src/index.js';

const w = new WebficScraper({ lang: 'in', timeout: 15000 });

const tests = [
    ['langList()', () => w.langList()],
    ['home("in")', () => w.home('in')],
    ['channel("in")', () => w.channel('in')],
    ['genreList("in")', () => w.genreList('in')],
    ['genre(0,1,"in")', () => w.genre(0, 1, 'in')],
    ['genre(99,1,"in")', () => w.genre(99, 1, 'in')],
    ['search("istriku",1,"in")', () => w.search('istriku', 1, 'in')],
    ['info(21000206426,"in")', () => w.info(21000206426, 'in')],
    ['chapterList(21000205228,1,"in")', () => w.chapterList(21000205228, 1, 'in')],
    ['stream(21000205228,10,"in")', () => w.stream(21000205228, 10, 'in')],
];

function shape(v, depth = 0) {
    if (v === null || v === undefined) return String(v);
    if (Array.isArray(v)) return `Array(${v.length})`;
    if (typeof v === 'object') {
        if (depth > 2) return 'obj';
        const kv = Object.keys(v).slice(0, 8).map(k => `${k}:${shape(v[k], depth + 1)}`).join(', ');
        return `{${kv}}`;
    }
    return `${typeof v}:${String(v).slice(0, 30)}`;
}

for (const [name, fn] of tests) {
    const t0 = Date.now();
    try {
        const r = await fn();
        const ms = Date.now() - t0;
        console.log(`[${ms > 5000 ? 'SLOW' : 'ok'}] ${ms}ms  ${name.padEnd(32)} success=${r.success} data=${shape(r.data)}`);
        if (r.message) console.log(`      msg: ${r.message.slice(0, 80)}`);
    } catch (e) {
        console.log(`[THROW] ${name}: ${e.message.slice(0, 100)}`);
    }
}
