import https from 'https';
import zlib from 'zlib';

function req(url, headers, body) {
    return new Promise((resolve) => {
        const u = new URL(url);
        const r = https.request({
            hostname: u.hostname, port: 443, path: u.pathname + u.search,
            method: 'POST',
            headers: { 'User-Agent': 'okhttp/4.10.0', 'Accept-Encoding': 'gzip', ...headers },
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
        r.write(JSON.stringify(body));
        r.end();
    });
}

const base = { 'Content-Type': 'application/json', pline: 'DRAMABOX', language: 'in' };
const variants = [
    ['register minimal + ptype/webParams', { ...base, ptype: 'WEB', webParams: JSON.stringify({ frequencyFlag: false }) }, { language: 'in' }],
    ['register + body deviceId', { ...base, ptype: 'WEB', webParams: JSON.stringify({ frequencyFlag: false }) }, { language: 'in', deviceId: 'test-device' }],
    ['login kosong + ptype/webParams', { ...base, ptype: 'WEB', webParams: JSON.stringify({ frequencyFlag: false }) }, {}],
];

for (const [label, h, b] of variants) {
    const r = await req('https://www.webfic.com/webfic/user/v2/register', h, b);
    console.log(`[${r.status}] ${label} -> ${r.text.replace(/\s+/g,' ').slice(0,140)}`);
}
