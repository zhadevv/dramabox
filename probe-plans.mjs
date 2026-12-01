// Verifikasi semua pola endpoint yang diberikan user (read-only).
import https from 'https';
import zlib from 'zlib';

function req(url, referer = '') {
    return new Promise((resolve) => {
        const u = new URL(url);
        const r = https.request({
            hostname: u.hostname, port: 443, path: u.pathname + u.search,
            method: 'GET',
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0 Safari/537.36',
                'Accept-Encoding': 'gzip',
                ...(referer ? { 'Referer': referer } : {})
            },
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
const WF = 'https://www.webfic.com';

function summarize(r, label) {
    let hint;
    if (r.text.includes('__NEXT_DATA__')) {
        const m = r.text.match(/<script id="__NEXT_DATA__" type="application\/json">(.*?)<\/script>/);
        if (m) {
            try {
                const nd = JSON.parse(m[1]);
                const pp = nd.props?.pageProps || {};
                const keys = Object.keys(pp).slice(0, 10);
                hint = `NEXT_DATA pageProps=[${keys}]`;
            } catch { hint = 'NEXT_DATA ada (parse error)'; }
        } else hint = 'NEXT_DATA ada';
    } else if (r.text.includes('pageProps')) {
        try {
            const j = JSON.parse(r.text);
            const pp = j.pageProps || {};
            hint = `JSON pageProps=[${Object.keys(pp).slice(0, 10)}] len=${r.text.length}`;
        } catch { hint = `JSON? len=${r.text.length}`; }
    } else {
        hint = r.text.replace(/\s+/g, ' ').slice(0, 80);
    }
    console.log(`[${r.status}] ${label}\n   ${hint}\n`);
}

// === DRAMABOXDB ===
const home = await req(`${HOST}/_next/data/${BUILD}/in.json`, HOST);
summarize(home, 'home in.json');

const search = await req(`${HOST}/_next/data/${BUILD}/in/search.json?searchValue=cinta`, HOST);
summarize(search, 'search.json?searchValue=cinta');

const browse = await req(`${HOST}/_next/data/${BUILD}/in/browse.json`, HOST);
summarize(browse, 'browse.json');

const browse2 = await req(`${HOST}/_next/data/${BUILD}/in/browse/0/2.json`, HOST);
summarize(browse2, 'browse/0/2.json');

const chan = await req(`${HOST}/_next/data/${BUILD}/in/channel/must-sees.json`, HOST);
summarize(chan, 'channel/must-sees.json');

const genres = await req(`${HOST}/_next/data/${BUILD}/in/genres.json`, HOST);
summarize(genres, 'genres.json');

const cast = await req(`${HOST}/_next/data/${BUILD}/in/name/20835.json`, HOST);
summarize(cast, 'name/20835.json');

const movie = await req(`${HOST}/_next/data/${BUILD}/in/movie/41000109100/tempest-of-vengeance.json`, HOST);
summarize(movie, 'movie/41000109100/tempest-of-vengeance.json');

const ep = await req(`${HOST}/ep/41000109100_tempest-of-vengeance/584224628_Episode-1`, HOST);
summarize(ep, 'ep/.../584224628_Episode-1 (HTML)');

// === WEBFIC ===
const wfHome = await req(`${WF}/in`, WF);
summarize(wfHome, 'webfic /in (HTML)');

const wfBrowse = await req(`${WF}/in/browse/0/all`, WF);
summarize(wfBrowse, 'webfic /in/browse/0/all');

const wfSearch = await req(`${WF}/in/search?searchValue=Istriku+tiga`, WF);
summarize(wfSearch, 'webfic /in/search?searchValue=Istriku');

const wfInfo = await req(`${WF}/in/book_info/21000206426/Romantis/Tiga-Hati-Satu-Cinta`, WF);
summarize(wfInfo, 'webfic /in/book_info/21000206426/...');

const wfCatalog = await req(`${WF}/in/catalog/21000205228`, WF);
summarize(wfCatalog, 'webfic /in/catalog/21000205228');

const wfBook = await req(`${WF}/in/book/Earning-a-Trillion-a-Day_21000205228/Chapter-10_939522`, WF);
summarize(wfBook, 'webfic /in/book/.../Chapter-10_939522');
