import https from 'https';
import zlib from 'zlib';

function req(url, headers = {}, method = 'GET', body = null) {
    return new Promise((resolve) => {
        const u = new URL(url);
        const r = https.request({
            hostname: u.hostname, port: 443, path: u.pathname + u.search,
            method, headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0 Safari/537.36', 'Accept-Encoding': 'gzip', ...headers },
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
                resolve({ status: res.statusCode, headers: res.headers, text });
            });
        });
        r.on('timeout', () => { r.destroy(); resolve({ status: 'timeout', headers: {}, text: '' }); });
        r.on('error', e => resolve({ status: 'ERR ' + (e.code || e.message), headers: {}, text: '' }));
        if (body) r.write(body);
        r.end();
    });
}

const BOOK = '42000037237';
const BUILD = 'dramaboxdb_prod_20261126';

// 1) isi movie json 124 bytes
const m = await req(`https://www.dramaboxdb.com/_next/data/${BUILD}/in/movie/${BOOK}.json`);
console.log('[movie json]', m.status, '| body:', m.text);

// 2) pola lengkap dengan slug
const slug = 'operasi-mantan-sang-miliuner';
const u2 = `https://www.dramaboxdb.com/_next/data/${BUILD}/in/movie/${BOOK}/${slug}.json`;
const r2 = await req(u2);
console.log('\n[slug json]', r2.status, '| len:', r2.text.length, '|', r2.text.replace(/\s+/g,' ').slice(0,150));

// 3) cari slug asli dari HTML halaman movie
const page = await req(`https://www.dramaboxdb.com/in/movie/${BOOK}`);
console.log('\n[halaman movie]', page.status, '| len:', page.text.length);
const slugMatch = page.text.match(/"slug":"([^"]+)"/);
console.log('  slug di HTML:', slugMatch ? slugMatch[1] : '(tidak ketemu)');
const buildMatch = page.text.match(/_next\/static\/([^/"']+)/);
console.log('  build id di HTML:', buildMatch ? buildMatch[1] : '(tidak ketemu)');
const nextData = page.text.match(/<script id="__NEXT_DATA__" type="application\/json">(.*?)<\/script>/);
if (nextData) {
    try {
        const nd = JSON.parse(nextData[1]);
        const pp = nd.props?.pageProps || {};
        console.log('  __NEXT_DATA__ pageProps keys:', Object.keys(pp));
        console.log('  pageProps:', JSON.stringify(pp).slice(0, 600));
    } catch (e) { console.log('  __NEXT_DATA__ parse gagal'); }
} else {
    console.log('  (tidak ada __NEXT_DATA__ di halaman ini)');
}
