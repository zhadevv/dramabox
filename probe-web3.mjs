import https from 'https';
import zlib from 'zlib';

function req(url, headers = {}, method = 'POST', body = null) {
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

const variants = [
    ['search/index {language,compliance:0}', { language: 'in', compliance: 0 }],
    ['search/index {language,compliance:0,keyword}', { language: 'in', compliance: 0, keyword: 'cinta' }],
    ['search/index {language,compliance:0,searchValue}', { language: 'in', compliance: 0, searchValue: 'cinta' }],
    ['search/index {language,compliance:0,name}', { language: 'in', compliance: 0, name: 'cinta' }],
];

for (const [name, body] of variants) {
    const r = await req('https://www.webfic.com/webfic/book/search/index', WF, 'POST', JSON.stringify(body));
    console.log(`[${r.status}] ${name}`);
    console.log('  ', r.text.replace(/\s+/g, ' ').slice(0, 300), '\n');
}
