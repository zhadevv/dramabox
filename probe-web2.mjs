import https from 'https';
import zlib from 'zlib';

function req(url, headers = {}, method = 'POST', body = null) {
    return new Promise((resolve) => {
        const u = new URL(url);
        const r = https.request({
            hostname: u.hostname, port: 443, path: u.pathname + u.search,
            method, headers: { 'User-Agent': 'Mozilla/5.0', 'Accept-Encoding': 'gzip', ...headers },
            timeout: 15000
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
        if (body) r.write(body);
        r.end();
    });
}

const J = { 'Content-Type': 'application/json' };
const WF = { 'Content-Type': 'application/json', pline: 'DRAMABOX', language: 'in' };
const TS = Date.now();

const checks = [
    ['sapi ad/cache/ua (tanpa token)', `https://sapi.dramaboxdb.com/drama-box/ad/cache/ua?timestamp=${TS}`, J,
        JSON.stringify({ clipboard: {}, ua: 'Mozilla/5.0', h5Uid: 'test-h5' })],
    ['webfic search/index', 'https://www.webfic.com/webfic/book/search/index', WF,
        JSON.stringify({ language: 'in', compliance: false })],
    ['webfic user/info (guest)', 'https://www.webfic.com/webfic/user/v2/info', WF, '{}'],
    ['webfic user/register (guest)', 'https://www.webfic.com/webfic/user/v2/register', WF,
        JSON.stringify({ language: 'in' })],
];

for (const [name, url, headers, body] of checks) {
    const r = await req(url, headers, 'POST', body);
    let hint = r.text.replace(/\s+/g, ' ').slice(0, 220);
    if (hint.includes('Access Denied')) hint = 'ACCESS DENIED (WAF)';
    console.log(`\n[${r.status}] ${name}\n  ${hint}`);
}
