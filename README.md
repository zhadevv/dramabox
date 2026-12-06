<div align="center">

<img src="assets/dramabox-icon.png" width="96" alt="Dramabox icon" />

# @zhadev/dramabox

**Unofficial Dramabox multi-provider library & CLI**

Scrape the official web pages or call the mobile API, with automatic token
handling, proxy support, and zhadevv Token Generator fallback.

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

## Table of contents

- [Features](#features)
- [Install](#install)
- [Providers](#providers)
- [Token strategy](#token-strategy)
- [Quick start](#quick-start)
- [Response contract](#response-contract)
- [CLI](#cli)
- [Downloader](#downloader)
- [Caching](#caching)
- [Compatibility](#compatibility)
- [Project structure](#project-structure)
- [Development](#development)
- [Roadmap](#roadmap)
- [Support](#support)
- [License](#license)
- [Links](#links)
- [Acknowledgements](#acknowledgements)
- [Disclaimer](#disclaimer)

## Features

- **4 access patterns** — web scraping (Dramabox + WebFic) and JSON API
  wrappers, unified behind one envelope.
- **Automatic token** — impersonates the Android app, rotates all sapi
  hosts, supports proxies, and falls back to a hosted zhadevv Token Generator service.
- **CLI ready** — `zdb` and `zhadev-dramabox` binaries with web/api modes.
- **Resumable downloads** — HTTP range chunks, `.part` resume, progress
  events.
- **TypeScript friendly** — full `.d.ts` definitions.
- **Caching & rate-limit aware** — built-in TTL cache, request delay, retry.
- **Multi-language docs** — `docs/en` and `docs/id`.

## Install

```bash
npm install @zhadev/dramabox
```

CLI global:

```bash
npm i -g @zhadev/dramabox
zdb --version
```

## Providers

| Class | Source | Auth | Purpose |
| --- | --- | --- | --- |
| `DramaboxScraper` | dramaboxdb.com pages | none | public data |
| `WebficScraper` | webfic.com pages | none | public data |
| `DramaboxWrapper` | mobile API `sapi` | automatic token | full API |
| `WebficWrapper` | webfic JSON API | none/incomplete | API access |
| `Dramabox` | facade | — | bundle all |

## Token strategy

1. Try every `sapi` host with an impersonated device profile and an
   RSA-SHA256 signed bootstrap request.
2. If all hosts fail (for example a blocked datacenter IP), fall back
   automatically to the hosted **zhadevv Token Generator**
   (`config.tokenFallbackUrl`).
3. A valid proxy (`config.proxy` or constructor option) is respected in both
   paths.

```js
import { updateConfig } from '@zhadev/dramabox';

updateConfig({ proxy: 'socks5://user:pass@127.0.0.1:1080' });
```

## Quick start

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

## Response contract

Every method returns:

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

Errors replace `data` with `null` and fill `error`:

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

# Utility
zdb --version
zdb list
zdb doctor
```

Common flags: `--lang`, `--json`, `--dumb-json`, `--save=<path>`,
`--timeout=<ms>`, `--retry=<n>`, `--proxy=<url>`, `--cookie=<str>`,
`--page=<n>`, `--page-size=<n>`, `--download`, `--quiet`, `--verbose`,
`--no-color`.

See [docs/en/CLI.md](docs/en/CLI.md) for the full command reference.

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

- Probes with `HEAD` for length and range support.
- Downloads in `chunkSize` byte ranges.
- Appends to `<dest>.part`; a later run resumes automatically.
- Renames to `dest` on completion.

## Caching

```js
const api = new DramaboxWrapper();
console.log(api.getCacheStats());
api.clearCache();
```

## Compatibility

- Node.js >= 18
- ESM (`dist/index.mjs`) and CommonJS (`dist/index.cjs`)
- TypeScript definitions (`dist/index.d.ts`)

## Project structure

```
dramabox/
├── bin/                  # zdb + zhadev-dramabox entry
├── src/
│   ├── core/             # config, http, request, auth/token, cache, errors
│   ├── providers/        # dramabox & webfic (scraper + wrapper)
│   ├── facade/           # combined Dramabox
│   ├── downloader/       # range/resume downloader
│   ├── cli/              # CLI router, parsers, ui
│   └── types/            # .d.ts
├── tests/                # unit, integration, e2e
├── docs/en, docs/id/     # multi-language docs
├── assets/               # icon, qris
├── response_examples/    # sample responses
└── esbuild.config.js
```

## Development

```bash
git clone https://github.com/zhadevv/dramabox.git
cd dramabox
npm install
npm run build
npm test
npm run lint
```

Scripts: `build`, `dev`, `test`, `test:unit`, `test:integration`,
`test:e2e`, `lint`, `format`.

## Roadmap

Planned work and upcoming providers (including the Melolo mobile app
provider) are tracked in [ROADMAP.md](ROADMAP.md).

## Support

Your support keeps the project alive. Thank you ❤️

| Coin / Network | Address |
| --- | --- |
| BNB Chain (BEP-20) | `0x896f35d0B71e014e62F5D26CAA0653A7B570Ecf0` |
| Bitcoin (BTC) | `bc1p7p34r3ev5qzy5n4z5kgwspr40j25tpskyj0ng9xhhen6zd2k52cq5w8qzp` |
| Solana (SOL) | `8SfFZGvKY3LhfWwg5sF4w1MuECzXt2TMiy5wMVDPtoD` |
| USDT (Ethereum / ERC-20) | `0x896f35d0B71e014e62F5D26CAA0653A7B570Ecf0` |

## License

MIT — see [LICENSE](LICENSE).

## Links

- npm: https://www.npmjs.com/package/@zhadev/dramabox
- GitHub: https://github.com/zhadevv/dramabox
- Issues: https://github.com/zhadevv/dramabox/issues
- Changelog: https://github.com/zhadevv/dramabox/blob/main/CHANGELOG.md

## Acknowledgements

Dramabox, WebFic, Node.js, undici, cheerio, and every contributor.

## Disclaimer

This project is not affiliated with, maintained, authorized, endorsed, or
sponsored by Dramabox or any of its affiliates. Use at your own risk.
