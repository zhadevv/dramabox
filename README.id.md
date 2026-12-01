# @zhadev/dramabox

Library dan CLI multi-provider Dramabox tidak resmi. Scrape halaman web publik
atau panggil API mobile dengan penanganan token otomatis, dukungan proxy, dan
fallback Vercel.

## Instalasi

```bash
npm install @zhadev/dramabox
```

CLI global:

```bash
npm i -g @zhadev/dramabox
zdb --version
```

## Mulai cepat

```js
import { DramaboxScraper, DramaboxWrapper } from '@zhadev/dramabox';

const scraper = new DramaboxScraper({ language: 'in' });
const home = await scraper.home('in');
const info = await scraper.info(41000109100, 'in');
const stream = await scraper.stream(41000109100, 1, 'in');

const api = new DramaboxWrapper({ language: 'in' });
const ping = await api.ping();
```

## Provider

| Kelas | Sumber | Auth |
| --- | --- | --- |
| `DramaboxScraper` | halaman web dramaboxdb.com | tanpa |
| `WebficScraper` | halaman web webfic.com | tanpa |
| `DramaboxWrapper` | API mobile (sapi) | token otomatis |
| `WebficWrapper` | API webfic | tanpa/belum lengkap |
| `Dramabox` | facade perangkai semua provider | — |

## Token

Pembuatan token mencoba host mobile lebih dulu, lalu fallback ke API Vercel
(`config.vercelTokenUrl`). Set `config.proxy` atau kirim `proxy` di constructor
untuk dukungan proxy residential.

## CLI

```
zdb <mode> <provider> <command> [args] [flags]
```

Contoh:

```bash
zdb web dramabox home --lang=in --json
zdb web dramabox info 41000109100 --lang=in
zdb web webfic chapter-list 21000205228 --lang=in
zdb api dramabox ping --lang=in
zdb api dramabox search "cinta" --lang=in --page=1
zdb web dramabox stream 41000109100 1 --download --quality=1080p
```

Lihat `docs/id/CLI.md` untuk referensi perintah lengkap.

## Downloader

```js
import { Downloader } from '@zhadev/dramabox';

const dl = new Downloader({ url, dest, chunkSize: 1024 * 1024 });
await dl.download({ onProgress: ({ received, total }) => console.log(received, total) });
```

Berbasis range, dapat dilanjutkan (`dest.part`), dan ramah paralel.
