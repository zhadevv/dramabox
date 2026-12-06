<div align="center">

<img src="assets/dramabox-icon.png" width="96" alt="Ikon Dramabox" />

# @zhadev/dramabox

**Library & CLI multi-provider Dramabox tidak resmi**

Scrape halaman web resmi atau panggil API mobile, dengan penanganan token
otomatis, dukungan proxy, dan fallback Token Generator zhadevv.

[![npm version](https://img.shields.io/npm/v/@zhadev/dramabox?style=for-the-badge&color=red)](https://www.npmjs.com/package/@zhadev/dramabox)
[![npm downloads](https://img.shields.io/npm/dt/@zhadev/dramabox?style=for-the-badge&color=blue)](https://www.npmjs.com/package/@zhadev/dramabox)
[![build](https://img.shields.io/badge/build-passing-brightgreen?style=for-the-badge)](https://github.com/zhadevv/dramabox/actions)
[![license](https://img.shields.io/badge/license-MIT-blue?style=for-the-badge)](LICENSE)
[![node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen?style=for-the-badge)](https://nodejs.org)
[![types](https://img.shields.io/badge/TypeScript-blue?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![undici](https://img.shields.io/badge/http-undici-0B7B5B?style=for-the-badge)](https://github.com/nodejs/undici)
[![cheerio](https://img.shields.io/badge/html-cheerio-6A3FB5?style=for-the-badge)](https://cheerio.js.org)

</div>

---

## Daftar isi

- [Fitur](#fitur)
- [Instalasi](#instalasi)
- [Provider](#provider)
- [Strategi token](#strategi-token)
- [Mulai cepat](#mulai-cepat)
- [Kontrak respons](#kontrak-respons)
- [CLI](#cli)
- [Downloader](#downloader)
- [Cache](#cache)
- [Kompatibilitas](#kompatibilitas)
- [Struktur proyek](#struktur-proyek)
- [Pengembangan](#pengembangan)
- [Roadmap](#roadmap)
- [Dukungan](#dukungan)
- [Lisensi](#lisensi)
- [Tautan](#tautanan)
- [Ucapan terima kasih](#ucapan-terima-kasih)
- [Disclaimer](#disclaimer)

## Fitur

- **4 pola akses** — scraping web (Dramabox + WebFic) dan pembungkus API
  JSON, disatukan dalam satu envelope.
- **Token otomatis** — meniru aplikasi Android, merotasi semua host sapi,
  mendukung proxy, dan fallback ke layanan Token Generator zhadevv.
- **Siap CLI** — binary `zdb` dan `zhadev-dramabox` dengan mode web/api.
- **Unduhan dapat dilanjutkan** — potongan HTTP range, resume `.part`,
  event progres.
- **Ramah TypeScript** — definisi `.d.ts` lengkap.
- **Cache & sadar rate-limit** — cache TTL bawaan, jeda request, retry.
- **Dokumentasi dua bahasa** — `docs/en` dan `docs/id`.

## Instalasi

```bash
npm install @zhadev/dramabox
```

CLI global:

```bash
npm i -g @zhadev/dramabox
zdb --version
```

## Provider

| Kelas | Sumber | Auth | Tujuan |
| --- | --- | --- | --- |
| `DramaboxScraper` | halaman dramaboxdb.com | tanpa | data publik |
| `WebficScraper` | halaman webfic.com | tanpa | data publik |
| `DramaboxWrapper` | API mobile `sapi` | token otomatis | API penuh |
| `WebficWrapper` | API JSON webfic | tanpa/belum lengkap | akses API |
| `Dramabox` | facade | — | gabungkan semua |

## Strategi token

1. Coba semua host `sapi` dengan profil perangkat tiruan dan request bootstrap
   bertanda tangan RSA-SHA256.
2. Jika semua host gagal (misal IP datacenter diblokir), fallback otomatis
   ke **zhadevv Token Generator** yang di-host (`config.tokenFallbackUrl`).
3. Proxy valid (`config.proxy` atau opsi constructor) dihormati di kedua
   jalur.

```js
import { updateConfig } from '@zhadev/dramabox';

updateConfig({ proxy: 'socks5://user:pass@127.0.0.1:1080' });
```

## Mulai cepat

```js
import { DramaboxScraper, DramaboxWrapper } from '@zhadev/dramabox';

const web = new DramaboxScraper({ language: 'in' });
const home = await web.home('in');
const detail = await web.info(41000109100, 'in');
const stream = await web.stream(41000109100, 1, 'in');

const api = new DramaboxWrapper({ language: 'in' });
const ping = await api.ping();
const chapters = await api.getChapters(41000109100);
```

## Kontrak respons

Setiap method mengembalikan:

```json
{
  "success": true,
  "status": 200,
  "author": "zhadevv",
  "data": {},
  "error": null,
  "meta": {
    "msg": null,
    "requestId": "req_...",
    "timing": { "receivedAt": "...", "processedAt": "...", "durationMs": 12 },
    "cache": { "hit": false, "ttlSeconds": 300, "etag": null },
    "pagination": { "type": "none" },
    "changelog": "https://github.com/zhadevv/dramabox/blob/main/CHANGELOG.md"
  }
}
```

Error mengganti `data` dengan `null` dan mengisi `error`:

```json
{
  "success": false,
  "status": 404,
  "data": null,
  "error": {
    "code": "NOT_FOUND",
    "message": "Drama not found",
    "target": "bookId",
    "details": [],
    "traceId": "trc_...",
    "githubIssue": "https://github.com/zhadevv/dramabox/issues"
  }
}
```

## CLI

```
zdb <mode> <provider> <command> [args] [flags]
```

```bash
# Web (scraper)
zdb web dramabox home --lang=in --json
zdb web dramabox info 41000109100 --lang=in
zdb web webfic chapter-list 21000205228 --lang=in
zdb web dramabox stream 41000109100 1 --download

# API (wrapper)
zdb api dramabox ping --lang=in
zdb api dramabox latest --page=1 --lang=in
zdb api dramabox search "cinta" --page=1 --lang=in

# Utilitas
zdb --version
zdb list
zdb doctor
```

Flag umum: `--lang`, `--json`, `--dumb-json`, `--save=<path>`,
`--timeout=<ms>`, `--retry=<n>`, `--proxy=<url>`, `--cookie=<str>`,
`--page=<n>`, `--page-size=<n>`, `--download`, `--quiet`, `--verbose`,
`--no-color`.

Lihat [docs/id/CLI.md](docs/id/CLI.md) untuk referensi perintah lengkap.

## Downloader

```js
import { Downloader } from '@zhadev/dramabox';

const dl = new Downloader({
  url: 'https://example.com/video.mp4',
  dest: './videos/video.mp4',
  chunkSize: 1024 * 1024,
  proxy: 'http://proxy:8080'
});

await dl.download({
  onProgress: ({ received, total }) => {
    console.log(`${Math.round((received / total) * 100)}%`);
  }
});
```

- Probe `HEAD` untuk panjang dan dukungan range.
- Unduh dalam potongan `chunkSize` byte.
- Menambah ke `<dest>.part`; proses berikutnya lanjut otomatis.
- Ganti nama menjadi `dest` saat selesai.

## Cache

```js
const api = new DramaboxWrapper();
console.log(api.getCacheStats());
api.clearCache();
```

## Kompatibilitas

- Node.js >= 18
- ESM (`dist/index.mjs`) dan CommonJS (`dist/index.cjs`)
- Definisi TypeScript (`dist/index.d.ts`)

## Struktur proyek

```
dramabox/
├── bin/                  # entry zdb + zhadev-dramabox
├── src/
│   ├── core/             # config, http, request, auth/token, cache, errors
│   ├── providers/        # dramabox & webfic (scraper + wrapper)
│   ├── facade/           # Dramabox gabungan
│   ├── downloader/       # downloader range/resume
│   ├── cli/              # router CLI, parsers, ui
│   └── types/            # .d.ts
├── tests/                # unit, integration, e2e
├── docs/en, docs/id/     # dokumentasi dua bahasa
├── assets/               # ikon, qris
├── response_examples/    # contoh respons
└── esbuild.config.js
```

## Pengembangan

```bash
git clone https://github.com/zhadevv/dramabox.git
cd dramabox
npm install
npm run build
npm test
npm run lint
```

Skrip: `build`, `dev`, `test`, `test:unit`, `test:integration`,
`test:e2e`, `lint`, `format`.

## Roadmap

Pekerjaan terencana dan provider mendatang (termasuk provider aplikasi mobile
Melolo) dilacak di [ROADMAP.md](ROADMAP.md).

## Dukungan

Dukungan Anda menjaga proyek tetap hidup. Terima kasih ❤️

| Koin / Jaringan | Alamat |
| --- | --- |
| BNB Chain (BEP-20) | `0x896f35d0B71e014e62F5D26CAA0653A7B570Ecf0` |
| Bitcoin (BTC) | `bc1p7p34r3ev5qzy5n4z5kgwspr40j25tpskyj0ng9xhhen6zd2k52cq5w8qzp` |
| Solana (SOL) | `8SfFZGvKY3LhfWwg5sF4w1MuECzXt2TMiy5wMVDPtoD` |
| USDT (Ethereum / ERC-20) | `0x896f35d0B71e014e62F5D26CAA0653A7B570Ecf0` |

## Lisensi

MIT — lihat [LICENSE](LICENSE).

## Tautan

- npm: https://www.npmjs.com/package/@zhadev/dramabox
- GitHub: https://github.com/zhadevv/dramabox
- Issues: https://github.com/zhadevv/dramabox/issues
- Changelog: https://github.com/zhadevv/dramabox/blob/main/CHANGELOG.md

## Ucapan terima kasih

Dramabox, WebFic, Node.js, undici, cheerio, dan semua kontributor.

## Disclaimer

Proyek ini tidak berafiliasi dengan, dikelola oleh, diotorisasi oleh,
didukung oleh, atau disponsori oleh Dramabox atau afiliasinya. Gunakan dengan
risiko Anda sendiri.
