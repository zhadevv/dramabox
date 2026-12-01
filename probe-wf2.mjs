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

// 1) info tanpa slug
for (const u of [
    'https://www.webfic.com/in/book_info/21000206426',
    'https://www.webfic.com/in/book_info/21000206426/all',
    'https://www.webfic.com/in/book_info/21000206426/Romantis',
]) {
    const { status, pp } = await props(u);
    console.log(`[${status}] ${u.split('/in/')[1]} -> bookInfo=${pp?.bookInfo ? 'ADA' : 'tidak'}`);
}

// 2) chapterList sample penuh (nama chapter)
const cat = await props('https://www.webfic.com/in/catalog/21000205228');
const ch0 = cat.pp?.chapterList?.[0];
console.log('\nchapter[0] full:', JSON.stringify(ch0));
const ch1 = cat.pp?.chapterList?.[1];
console.log('chapter[1] full:', JSON.stringify(ch1));

// 3) stream chapterInfo
const st = await props('https://www.webfic.com/in/book/Earning-a-Trillion-a-Day_21000205228/Chapter-10_939522');
console.log('\nchapterInfo keys:', st.pp?.chapterInfo ? Object.keys(st.pp.chapterInfo) : 'null');
const ci = st.pp?.chapterInfo;
if (ci) {
    console.log('filePath:', ci.filePath);
    console.log('content len:', (ci.content||'').length, '| preview len:', (ci.previewContent||'').length);
    console.log('price:', ci.price, '| allowCopy:', ci.allowCopy);
}
