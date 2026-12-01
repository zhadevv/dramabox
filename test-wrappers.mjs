import { DramaboxWrapper, WebficWrapper } from './src/index.js';

const dw = new DramaboxWrapper({ timeout: 15000 });
const ww = new WebficWrapper({ timeout: 15000 });

const tests = [
    ['DramaboxWrapper.ping()', () => dw.ping()],
    ['DramaboxWrapper.login({})', () => dw.login({})],
    ['DramaboxWrapper.register({})', () => dw.register({})],
    ['WebficWrapper.ping()', () => ww.ping()],
    ['WebficWrapper.getCategories(1,3)', () => ww.getCategories(1, 3)],
    ['WebficWrapper.getBooksByCategory(449,1,2)', () => ww.getBooksByCategory(449, 1, 2)],
    ['WebficWrapper.searchDramaIndex()', () => ww.searchDramaIndex()],
    ['WebficWrapper.getDramaDetailV2(42000036758)', () => ww.getDramaDetailV2('42000036758')],
    ['WebficWrapper.login({})', () => ww.login({})],
    ['WebficWrapper.register({})', () => ww.register({})],
];

for (const [name, fn] of tests) {
    const t0 = Date.now();
    try {
        const r = await fn();
        const ms = Date.now() - t0;
        const d = r?.data;
        const dstr = Array.isArray(d) ? `Array(${d.length})` : (d && typeof d === 'object' ? `Object(${JSON.stringify(d).slice(0, 70)}…)` : String(d));
        console.log(`[${ms > 5000 ? 'SLOW' : 'ok'}] ${ms}ms  ${name.padEnd(40)} success=${r.success} msg=${r.message ?? 'null'} data=${dstr}`);
    } catch (e) {
        console.log(`[THROW] ${name}: ${e.message.slice(0, 100)}`);
    }
}
