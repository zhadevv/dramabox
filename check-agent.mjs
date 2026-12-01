// Verifikasi wiring proxy agent: coba https melalui 3 proxy yang TCP-nya hidup.
import { HttpsProxyAgent } from 'https-proxy-agent';
import https from 'https';

const proxies = ['http://20.205.61.143:8080', 'http://172.67.74.158:8080', 'http://45.9.190.212:80'];

function get(url, agent, timeout = 8000) {
    return new Promise((resolve) => {
        const u = new URL(url);
        const req = https.request({
            hostname: u.hostname, port: 443, path: u.pathname,
            method: 'GET', agent, timeout
        }, res => {
            res.resume();
            resolve(`HTTP ${res.statusCode}`);
        });
        req.on('timeout', () => { req.destroy(); resolve('timeout'); });
        req.on('error', e => resolve(`ERR ${e.code || e.message}`));
        req.end();
    });
}

for (const p of proxies) {
    const agent = new HttpsProxyAgent(p);
    console.log(`${p} -> github:`, await get('https://github.com', agent));
    agent.destroy?.();
}
