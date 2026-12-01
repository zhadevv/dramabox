import https from 'https';
import zlib from 'zlib';

function req(url) {
    return new Promise((resolve) => {
        const u = new URL(url);
        const r = https.request({
            hostname: u.hostname, port: 443, path: u.pathname + u.search,
            method: 'GET', headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0 Safari/537.36', 'Accept-Encoding': 'gzip' },
            timeout: 20000
        }, res => {
            const chunks = [];
            res.on('data', c => chunks.push(c));
            res.on('end', () => {
                const buf = Buffer.concat(chunks);
                const enc = (res.headers['content-encoding'] || '').toLowerCase();
                let text;
                try {
                    if (enc.includes('br')) text = zlib.brotliDecompressSync(buf).toString();
                    else if (enc.includes('gzip')) text = zlib.gunzipSync(buf).toString();
                    else text = buf.toString('utf8');
                } catch { text = buf.toString('utf8'); }
                resolve({ status: res.statusCode, text });
            });
        });
        r.on('timeout', () => { r.destroy(); resolve({ status: 'timeout', text: '' }); });
        r.on('error', e => resolve({ status: 'ERR ' + (e.code || e.message), text: '' }));
        r.end();
    });
}

const BUILD = 'dramaboxdb_prod_20261126';
const checks = [
    [`home in.json`, `https://www.dramaboxdb.com/_next/data/${BUILD}/in.json`],
    [`home in.json (slash)`, `https://www.dramaboxdb.com/_next/data/${BUILD}/in.json`],
    [`search.json?searchValue=cinta`, `https://www.dramaboxdb.com/_next/data/${BUILD}/in/search.json?searchValue=cinta`],
    [`browse.json`, `https://www.dramaboxdb.com/_next/data/${BUILD}/in/browse.json`],
    [`browse/0/1.json`, `https://www.dramaboxdb.com/_next/data/${BUILD}/in/browse/0/1.json`],
];

for (const [name, url] of checks) {
    const r = await req(url);
    let hint = r.text.replace(/\s+/g, ' ').slice(0, 100);
    if (r.text.includes('pageProps')) {
        try {
            const j = JSON.parse(r.text);
            const pp = j.pageProps || {};
            hint = `pageProps keys=[${Object.keys(pp).slice(0,8)}] len=${r.text.length}`;
        } catch { hint = `pageProps? len=${r.text.length}`; }
    }
    console.log(`[${r.status}] ${name}\n   ${hint}\n`);
}
