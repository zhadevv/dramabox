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

// Cari bookId yang benar2 ada: browse kategori 449
const b = await req('https://www.webfic.com/webfic/home/browse', WF, 'POST', JSON.stringify({ typeTwoId: 449, pageNo: 1, pageSize: 5 }));
let BOOK = null;
try {
    const j = JSON.parse(b.text);
    const bl = j?.data?.bookList || [];
    if (bl.length) { BOOK = bl[0].bookId; console.log('bookId dari browse:', BOOK, '|', bl[0].bookName); }
} catch { console.log('browse gagal', b.text.slice(0,100)); }

if (BOOK) {
    const variants = [
        [`POST body {id,language}`, 'POST', `https://www.webfic.com/webfic/book/detail/v2`, JSON.stringify({ id: BOOK, language: 'in' })],
        [`GET tanpa language`, 'GET', `https://www.webfic.com/webfic/book/detail/v2?id=${BOOK}`, null],
        [`GET language=en`, 'GET', `https://www.webfic.com/webfic/book/detail/v2?id=${BOOK}&language=en`, null],
        [`GET language=in`, 'GET', `https://www.webfic.com/webfic/book/detail/v2?id=${BOOK}&language=in`, null],
    ];
    for (const [name, method, url, body] of variants) {
        const r = await req(url, WF, method, body);
        let hint = r.text.replace(/\s+/g, ' ').slice(0, 180);
        try {
            const j = JSON.parse(r.text);
            const data = j.data || {};
            hint = `success=${j.success} keys=[${Object.keys(data)}] book=${data.book ? 'ADA' : 'kosong'} chapterList=${(data.chapterList||[]).length}`;
        } catch {}
        console.log(`[${r.status}] ${name} -> ${hint}`);
    }
}
