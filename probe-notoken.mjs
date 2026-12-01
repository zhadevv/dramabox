// Probe: endpoint mana yang hidup tanpa token dari IP ini?
import https from 'https';
import zlib from 'zlib';

const UA = 'okhttp/4.10.0';

function req(url, headers = {}, method = 'GET', body = null) {
    return new Promise((resolve) => {
        const u = new URL(url);
        const r = https.request({
            hostname: u.hostname, port: 443, path: u.pathname + u.search,
            method, headers: { 'User-Agent': UA, 'Accept-Encoding': 'gzip', ...headers },
            timeout: 12000
        }, res => {
            const chunks = [];
            res.on('data', c => chunks.push(c));
            res.on('end', () => {
                const buf = Buffer.concat(chunks);
                let text;
                const enc = (res.headers['content-encoding'] || '').toLowerCase();
                try {
                    if (enc.includes('br')) text = zlib.brotliDecompressSync(buf).toString();
                    else if (enc.includes('gzip')) text = zlib.gunzipSync(buf).toString();
                    else text = buf.toString('utf8');
                } catch { text = buf.toString('utf8'); }
                resolve({ status: res.statusCode, text: text.slice(0, 200) });
            });
        });
        r.on('timeout', () => { r.destroy(); resolve({ status: 'timeout', text: '' }); });
        r.on('error', e => resolve({ status: 'ERR ' + (e.code || e.message), text: '' }));
        if (body) r.write(body);
        r.end();
    });
}

const TS = Date.now();
const checks = [
    // --- sapi tanpa token ---
    ['sapi THEATER (tanpa token)', 'POST', `https://sapi.dramaboxdb.com/drama-box/he001/theater?timestamp=${TS}`, { 'Content-Type': 'application/json' }, JSON.stringify({ index: 1, channelId: 48, pageNo: 1 })],
    ['sapi SEARCH_INDEX (tanpa token)', 'POST', `https://sapi.dramaboxdb.com/drama-box/search/index?timestamp=${TS}`, { 'Content-Type': 'application/json' }, '{}'],
    ['sapi RESERVE (tanpa token)', 'POST', `https://sapi.dramaboxdb.com/drama-box/he001/reserveBook?timestamp=${TS}`, { 'Content-Type': 'application/json' }, '{}'],
    ['sapi RANK (tanpa token)', 'POST', `https://sapi.dramaboxdb.com/drama-box/he001/rank?timestamp=${TS}`, { 'Content-Type': 'application/json' }, JSON.stringify({ rankType: 2 })],
    // --- webfic tanpa token ---
    ['webfic BROWSE (tanpa token)', 'POST', 'https://www.webfic.com/webfic/home/browse', { 'Content-Type': 'application/json', pline: 'DRAMABOX', language: 'in' }, JSON.stringify({ typeTwoId: 0, pageNo: 1, pageSize: 5 })],
    ['webfic DETAIL v2 (tanpa token)', 'GET', 'https://www.webfic.com/webfic/book/detail/v2?id=42000036758&language=in', {}, null],
    // --- CDN gambar (host lain) ---
    ['CDN thwztchapter (gambar)', 'GET', 'https://thwztchapter.dramaboxdb.com/data/cppartner/4x2/42x0/420x0/42000036758/42000036758.jpg@w=240&h=400', {}, null],
];

for (const [name, method, url, headers, body] of checks) {
    const r = await req(url, headers, method, body);
    let hint = r.text.replace(/\s+/g, ' ').slice(0, 120);
    if (hint.includes('Access Denied')) hint = 'ACCESS DENIED (WAF)';
    console.log(`[${r.status}] ${name}\n   ${hint}\n`);
}
