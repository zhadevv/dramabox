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

async function dump(url, label) {
    const r = await req(url);
    const m = r.text.match(/<script id="__NEXT_DATA__" type="application\/json">(.*?)<\/script>/);
    if (!m) { console.log(`# ${label}: [${r.status}] tanpa NEXT_DATA`); return; }
    let nd;
    try { nd = JSON.parse(m[1]); } catch { console.log(`# ${label}: NEXT_DATA parse error`); return; }
    const pp = nd.props?.pageProps || {};
    console.log(`# ${label} [${r.status}] pageProps keys=${Object.keys(pp)}`);
    for (const [k, v] of Object.entries(pp)) {
        if (k === '_nextI18Next') continue;
        if (Array.isArray(v)) {
            const first = v[0];
            console.log(`  ${k}: array(${v.length}) itemKeys=${first && typeof first === 'object' ? Object.keys(first).slice(0,16) : typeof first}`);
        } else if (v && typeof v === 'object') {
            console.log(`  ${k}: obj keys=${Object.keys(v).slice(0,18)}`);
        } else {
            console.log(`  ${k}: ${String(v).slice(0,60)}`);
        }
    }
    console.log();
}

await dump('https://www.webfic.com/in', 'HOME /in');
await dump('https://www.webfic.com/in/more/popular', 'CHANNEL more/popular');
await dump('https://www.webfic.com/in/browse/0/all', 'GENRE browse/0/all');
await dump('https://www.webfic.com/in/browse/99/Urban-Realistis', 'GENRE browse/99/Urban-Realistis');
await dump('https://www.webfic.com/in/book_info/21000206426/Romantis/Tiga-Hati-Satu-Cinta', 'INFO book_info');
await dump('https://www.webfic.com/in/catalog/21000205228', 'CATALOG');
await dump('https://www.webfic.com/in/book/Earning-a-Trillion-a-Day_21000205228/Chapter-10_939522', 'STREAM book');
