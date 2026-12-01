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

const BUILD = 'dramaboxdb_prod_20261126';
const HOST = 'https://www.dramaboxdb.com';

async function jsonDump(name, url) {
    const r = await req(url);
    if (r.status !== 200) { console.log(`# ${name}: [${r.status}]`); return; }
    let j;
    try { j = JSON.parse(r.text); } catch { console.log(`# ${name}: bukan JSON`); return; }
    const pp = j.pageProps || {};
    console.log(`# ${name} (pageProps keys: ${Object.keys(pp)})`);
    for (const [k, v] of Object.entries(pp)) {
        if (k === '_nextI18Next') continue;
        if (Array.isArray(v)) {
            console.log(`  ${k}: array len=${v.length}, item keys=${v[0] && typeof v[0] === 'object' ? Object.keys(v[0]).slice(0,14) : typeof v[0]}`);
        } else if (v && typeof v === 'object') {
            console.log(`  ${k}: obj keys=${Object.keys(v).slice(0,14)}`);
        } else {
            console.log(`  ${k}: ${v}`);
        }
    }
    console.log();
}

await jsonDump('HOME', `${HOST}/_next/data/${BUILD}/in.json`);
await jsonDump('SEARCH', `${HOST}/_next/data/${BUILD}/in/search.json?searchValue=cinta`);
await jsonDump('GENRES', `${HOST}/_next/data/${BUILD}/in/genres.json`);
await jsonDump('CHANNEL', `${HOST}/_next/data/${BUILD}/in/channel/must-sees.json`);
await jsonDump('NAME', `${HOST}/_next/data/${BUILD}/in/name/20835.json`);
await jsonDump('MOVIE', `${HOST}/_next/data/${BUILD}/in/movie/41000109100/tempest-of-vengeance.json`);

// EP HTML — parse NEXT_DATA
const ep = await req(`${HOST}/ep/41000109100_tempest-of-vengeance/584224628_Episode-1`);
const m = ep.text.match(/<script id="__NEXT_DATA__" type="application\/json">(.*?)<\/script>/);
if (m) {
    const nd = JSON.parse(m[1]);
    const pp = nd.props?.pageProps || {};
    console.log(`# EP HTML (pageProps keys: ${Object.keys(pp)})`);
    for (const [k, v] of Object.entries(pp)) {
        if (k === '_nextI18Next') continue;
        if (Array.isArray(v)) console.log(`  ${k}: array len=${v.length}`);
        else if (v && typeof v === 'object') console.log(`  ${k}: obj keys=${Object.keys(v).slice(0,16)}`);
        else console.log(`  ${k}: ${String(v).slice(0,60)}`);
    }
    console.log('\n  chapterInfo sample:', JSON.stringify(pp.chapterInfo).slice(0, 600));
    console.log('  current sample:', JSON.stringify(pp.current).slice(0, 300));
    console.log('  freeSource sample:', JSON.stringify(pp.freeSource).slice(0, 300));
} else {
    console.log('# EP HTML: tidak ada NEXT_DATA');
}
