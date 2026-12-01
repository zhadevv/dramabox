import https from 'https';
import zlib from 'zlib';

function req(url) {
    return new Promise((resolve) => {
        const u = new URL(url);
        const r = https.request({
            hostname: u.hostname, port: 443, path: u.pathname + u.search,
            method: 'GET',
            headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0 Safari/537.36', 'Accept-Encoding': 'gzip' },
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

async function props(url) {
    const r = await req(url);
    const m = r.text.match(/<script id="__NEXT_DATA__" type="application\/json">(.*?)<\/script>/);
    if (!m) return { status: r.status, pp: null };
    try { return { status: r.status, pp: JSON.parse(m[1]).props?.pageProps }; }
    catch { return { status: r.status, pp: null }; }
}

const urls = [
    ['info slug="a"', 'https://www.webfic.com/in/book_info/21000206426/all/a'],
    ['stream slug="a"', 'https://www.webfic.com/in/book/a_21000205228/Chapter-10_939522'],
    ['stream chapter salah (cid 999999)', 'https://www.webfic.com/in/book/a_21000205228/Chapter-10_999999'],
    ['stream name salah (Chapter-99)', 'https://www.webfic.com/in/book/a_21000205228/Chapter-99_939522'],
];
for (const [label, u] of urls) {
    const { status, pp } = await props(u);
    const ok = pp?.bookInfo && pp.chapterInfo ? 'bookInfo+chapterInfo=ADA' : (pp?.bookInfo ? 'bookInfo=ADA' : 'kosong');
    console.log(`[${status}] ${label} -> ${ok}`);
}
