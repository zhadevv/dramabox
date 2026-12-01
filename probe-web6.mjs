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
                resolve({ status: res.statusCode, text });
            });
        });
        r.on('timeout', () => { r.destroy(); resolve({ status: 'timeout', text: '' }); });
        r.on('error', e => resolve({ status: 'ERR ' + (e.code || e.message), text: '' }));
        if (body) r.write(body);
        r.end();
    });
}

const BOOK = '42000037237';
const BUILD = 'dramaboxdb_prod_20261126';
const urls = [
    `https://www.dramaboxdb.com/_next/data/${BUILD}/in/drama/${BOOK}.json`,
    `https://www.dramaboxdb.com/_next/data/${BUILD}/in/movie/${BOOK}.json`,
    `https://infocdn.dramaboxdb.com/seo/dramaboxdb/_next/data/${BUILD}/in/drama/${BOOK}.json`,
    `https://www.dramaboxdb.com/_next/data/${BUILD}/in/drama/${BOOK}/operasi-mantan-sang-miliuner.json`,
    `https://www.dramaboxdb.com/in/drama/${BOOK}`,
];

for (const u of urls) {
    const r = await req(u);
    let hint = r.text.replace(/\s+/g, ' ').slice(0, 120);
    if (r.status === 200 && r.text.includes('pageProps')) hint = 'pageProps FOUND (' + r.text.length + ' bytes)';
    else if (r.status === 200) hint = 'HTML/JSON ' + r.text.length + ' bytes: ' + hint;
    console.log(`[${r.status}] ${u.replace('https://', '')}\n   ${hint}\n`);
}
