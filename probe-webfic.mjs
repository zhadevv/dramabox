// Probe webfic: detail penuh + apakah ada endpoint chapter/video tanpa token.
import zlib from 'zlib';

const UA = 'okhttp/4.10.0';

function req(url, headers = {}, method = 'GET', body = null) {
    return new Promise((resolve) => {
        const u = new URL(url);
        const http = u.protocol === 'http:' ? require('http') : require('https');
        const r = http.request({
            hostname: u.hostname, port: u.port || (u.protocol === 'http:' ? 80 : 443),
            path: u.pathname + u.search, method,
            headers: { 'User-Agent': UA, 'Accept-Encoding': 'gzip', ...headers },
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

const H = { 'Content-Type': 'application/json', pline: 'DRAMABOX', language: 'in' };

// 1) Detail penuh
const d = await req('https://www.webfic.com/webfic/book/detail/v2?id=42000036758&language=in', H, 'GET');
console.log('[detail v2]', d.status);
try {
    const j = JSON.parse(d.text);
    const data = j.data || {};
    console.log('  keys data:', Object.keys(data));
    console.log('  book keys:', Object.keys(data.book || {}));
    console.log('  chapterList len:', (data.chapterList || []).length);
    const ch0 = (data.chapterList || [])[0];
    console.log('  chapter[0]:', JSON.stringify(ch0 || null).slice(0, 400));
} catch { console.log('  RAW:', d.text.slice(0, 300)); }

// 2) Coba endpoint yang mungkin ada untuk chapter
const candidates = [
    ['chapterv2/detail (webfic)', 'https://www.webfic.com/webfic/book/detail/v2?id=42000036758&language=in'],
];
