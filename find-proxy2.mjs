// Proxy finder v2: http+socks, categorize error, cari non-403 / TOKEN.
import { updateConfig } from './src/utils/config.js';
import { generateToken, clearTokenCache } from './src/utils/token.js';

const CONCURRENCY = 30;
const TIMEOUT_MS = 6000;

async function fetchText(url, timeoutMs = 20000) {
    const ac = new AbortController();
    const t = setTimeout(() => ac.abort(), timeoutMs);
    try {
        const r = await fetch(url, { signal: ac.signal });
        return await r.text();
    } finally {
        clearTimeout(t);
    }
}

const sources = [
    'https://raw.githubusercontent.com/monosans/proxy-list/main/proxies/http.txt',
    'https://raw.githubusercontent.com/monosans/proxy-list/main/proxies/socks4.txt',
    'https://raw.githubusercontent.com/monosans/proxy-list/main/proxies/socks5.txt',
    'https://raw.githubusercontent.com/TheSpeedX/PROXY-List/master/http.txt',
    'https://raw.githubusercontent.com/TheSpeedX/PROXY-List/master/socks4.txt',
    'https://raw.githubusercontent.com/TheSpeedX/PROXY-List/master/socks5.txt',
    'https://api.proxyscrape.com/v2/?request=getproxies&protocol=http&timeout=5000&country=all&ssl=no&anonymity=all',
    'https://api.proxyscrape.com/v2/?request=getproxies&protocol=socks4&timeout=5000&country=all&anonymity=all'
];

const seen = new Map(); // "host:port" -> type
for (const src of sources) {
    try {
        const text = await fetchText(src);
        const type = src.includes('socks5') ? 'socks5' : src.includes('socks4') ? 'socks4' : 'http';
        for (const line of text.split(/\r?\n/)) {
            const m = line.trim().match(/^([\d.]+):(\d+)$/);
            if (m && !seen.has(line.trim())) seen.set(line.trim(), type);
        }
        console.log(`list ${src.split('/')[4] || src.split('/')[2]} (${type}) -> total ${seen.size}`);
    } catch (e) {
        console.log(`list gagal ${src.slice(0, 50)}: ${e.message.slice(0, 40)}`);
    }
}
const proxies = [...seen.entries()].slice(0, 220);
console.log(`Total proxy dicoba: ${proxies.length}\n`);

let done = 0;
const results = { TOKEN: [], NON403: [], '403': 0, TIMEOUT: 0, REFUSED: 0, OTHER: 0, samples: [] };

async function testProxy(entry) {
    const [proxy, type] = entry;
    const proxyUrl = `${type}://${proxy}`;
    updateConfig({ proxy: proxyUrl, requestDelay: 0, timeout: TIMEOUT_MS, alternateBaseUrls: [], maxRetries: 0 });
    clearTokenCache();
    try {
        const tok = await generateToken('in');
        results.TOKEN.push({ proxy, type, token: tok.token.slice(0, 24) });
    } catch (e) {
        const msg = e.message || '';
        if (msg.includes('403')) { results['403']++; }
        else if (msg.includes('timeout')) { results.TIMEOUT++; }
        else if (msg.includes('ECONNREFUSED')) { results.REFUSED++; }
        else { results.OTHER++; if (results.samples.length < 5) results.samples.push({ proxy, type, msg: msg.slice(0, 80) }); }
    }
}

async function run() {
    let i = 0;
    async function pump() {
        while (i < proxies.length) {
            const entry = proxies[i++];
            await testProxy(entry);
            done++;
            if (done % 30 === 0) {
                console.log(`... ${done}/${proxies.length} (TOKEN=${results.TOKEN.length} NON403=${results.NON403.length} 403=${results['403']} timeout=${results.TIMEOUT} refused=${results.REFUSED})`);
            }
            if (results.TOKEN.length >= 3) break;
        }
    }
    await Promise.all(Array.from({ length: CONCURRENCY }, () => pump()));
    // HASIL
    console.log('\n=== Hasil ===');
    console.log('TOKEN:', results.TOKEN);
    console.log('NON403:', results.NON403);
    console.log('403:', results['403'], '| timeout:', results.TIMEOUT, '| refused:', results.REFUSED, '| other:', results.OTHER);
    if (results.samples.length) { console.log('contoh error lain:'); for (const s of results.samples) console.log(' ', s.proxy, s.type, '->', s.msg); }
}

await run();
