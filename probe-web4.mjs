import https from 'https';
import zlib from 'zlib';

function req(url, headers = {}, method = 'GET', body = null) {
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

const WF = { 'Content-Type': 'application/json', pline: 'DRAMABOX', language: 'in' };
const BOOK = '42000036648'; // bookId segar dari search/index

// detail v2
const d = await req(`https://www.webfic.com/webfic/book/detail/v2?id=${BOOK}&language=in`, WF, 'GET');
console.log('[detail v2]', d.status);
try {
    const j = JSON.parse(d.text);
    const data = j.data || {};
    console.log('  success:', j.success, '| status:', j.status, '| message:', j.message);
    console.log('  data keys:', Object.keys(data));
    console.log('  book keys:', Object.keys(data.book || {}));
    console.log('  chapterList len:', (data.chapterList || []).length);
    const ch0 = (data.chapterList || [])[0];
    console.log('  chapter[0]:', JSON.stringify(ch0).slice(0, 500));
} catch { console.log('  RAW:', d.text.replace(/\s+/g,' ').slice(0, 300)); }

// coba varian: detail versi lain tanpa v2
const d2 = await req(`https://www.webfic.com/webfic/book/detail?id=${BOOK}&language=in`, WF, 'GET');
console.log('\n[detail (no v2)]', d2.status, '->', d2.text.replace(/\s+/g,' ').slice(0, 150));
