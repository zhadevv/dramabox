# @zhadev/dramabox

Unofficial Dramabox multi-provider library and CLI. Scrape the public web
pages or call the mobile API with automatic token handling, proxy support,
and Vercel fallback.

## Install

```bash
npm install @zhadev/dramabox
```

CLI global:

```bash
npm i -g @zhadev/dramabox
zdb --version
```

## Quick start

```js
import { DramaboxScraper, DramaboxWrapper } from '@zhadev/dramabox';

const scraper = new DramaboxScraper({ language: 'in' });
const home = await scraper.home('in');
const info = await scraper.info(41000109100, 'in');
const stream = await scraper.stream(41000109100, 1, 'in');

const api = new DramaboxWrapper({ language: 'in' });
const ping = await api.ping();
```

## Providers

| Class | Source | Auth |
| --- | --- | --- |
| `DramaboxScraper` | dramaboxdb.com web pages | none |
| `WebficScraper` | webfic.com web pages | none |
| `DramaboxWrapper` | mobile API (sapi) | automatic token |
| `WebficWrapper` | webfic API | none/incomplete |
| `Dramabox` | facade bundling all providers | — |

## Token

Token generation tries the mobile hosts first, then falls back to the
Vercel API (`config.vercelTokenUrl`). Set `config.proxy` or pass `proxy` in
the constructor for residential proxy support.

## CLI

```
zdb <mode> <provider> <command> [args] [flags]
```

Examples:

```bash
zdb web dramabox home --lang=in --json
zdb web dramabox info 41000109100 --lang=in
zdb web webfic chapter-list 21000205228 --lang=in
zdb api dramabox ping --lang=in
zdb api dramabox search "cinta" --lang=in --page=1
zdb web dramabox stream 41000109100 1 --download --quality=1080p
```

See `docs/en/CLI.md` for the full command reference.

## Downloader

```js
import { Downloader } from '@zhadev/dramabox';

const dl = new Downloader({ url, dest, chunkSize: 1024 * 1024 });
await dl.download({ onProgress: ({ received, total }) => console.log(received, total) });
```

Range-based, resumable (`dest.part`), and concurrent-friendly.
