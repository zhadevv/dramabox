# Changelog

All notable changes to this project are documented in this file. Format based
on [Keep a Changelog](https://keepachangelog.com/), and this project adheres
to [Semantic Versioning](https://semver.org/).

## [0.0.5] — 2026-12-06

### Added

- `DramaboxWrapper.decryptUrlVideo(url, options?)` — decrypts
  Aliyun-encrypted video URLs (`*.encrypt.mp4?...etavirp_nuyila=1`).
  Derives the media key via the private Aliyun metadata (master-key
  AES-128-CBC, MD5-handshake key derivation), decrypts each video/audio
  sample in-place with AES-128-ECB, and optionally writes to disk via
  `options.outFile`.
- Video quality support:
  - `getChapters` now returns `qualities` per chapter.
  - `getStreamUrl(bookId, episode|chapterId, quality?)` selects a specific
    resolution (e.g. 720, 1080) and reports `selectedQuality`.
  - `batchDownload(bookId, { quality })` honors a preferred quality.
- `chapterId` support across stream methods:
  - `DramaboxWrapper.getStreamUrl` / `getEpisodeDetails` accept a chapterId
    as the episode argument.
  - `DramaboxScraper.stream` and `WebficScraper.stream` accept a chapterId.
  - New `WebficWrapper.stream(bookId, chapterId, lang?)`.
- `MeloloWrapper.getVideo(videoId, contentType?)` — alias of `videoModel`,
  matching common wrapper conventions (each episode has its own `vid`).
- `MeloloWrapper` — new provider for Melolo (`com.worldance.drama`):
  - Static device profile from APK 5.5.6 reverse engineering.
  - BYOH (bring-your-own-headers) overrides.
  - Methods: `langList`, `ping`, `categories`, `search`, `suggest`,
    `bookDetail`, `directory`, `videoDetail`, `multiVideoDetail`,
    `videoModel`, `getVideo`.
- CLI support for melolo (`zdb api melolo ...`).
- Full provider test runner: `scripts/test-all-providers.mjs` (covers every
  public method with WAF-vs-bug classification).
- Documentation overhaul:
  - `docs/INDEX.md`, `docs/llms.txt`, `docs/llms-full.txt` with raw GitHub
    links.
  - Full per-method docs under `docs/{en,id}/providers/<PROVIDER>/METHODS/`.
  - Provider `INDEX.md`, `METHOD.md`, `AUTHENTICATION.md`.
  - Library guides `1-GLOBAL-FACADE.md` … `7-DOWNLOADER.md`.
  - Shared docs (`CONFIG.md`, `CACHE.md`, `DOWNLOADER.md`).
  - API integration doc for the zhadevv Token Generator.
- Unit tests for MeloloWrapper, Aliyun decrypt internals, and video quality
  selection.

### Fixed

- «Invalid URL» on sapi requests when the token came from the fallback
  generator: the request host is now validated and defaults to `baseUrl`.
- `WebficWrapper.getDramaDetailV2` returned success with null data because
  the upstream endpoint replies without `data`; it now falls back to the
  web scraper for real content.
- CLI version resolution (`package.json` path) in bundled `dist/cli.js` and
  `bin/zdb.js`.
- Melolo default host corrected to the working API host.
- Removed «Vercel» naming; the fallback service is referred to as
  «zhadevv Token Generator» (URL unchanged).

### Notes

- From datacenter IPs, the sapi endpoints respond with `403 Access Denied`
  (WAF). The token bootstrap falls back to the zhadevv Token Generator;
  data endpoints still require a residential/mobile IP or a proxy.

## [0.0.4] — 2026-12-01

### Added

- Workflow CI library: `.github/workflows/ci.yml` (matrix Node 18/20/22,
  lint, test, build, CLI smoke) and manual `publish.yml` for npm releases.
- E2E CLI suite (`tests/e2e/cli.test.js`): version, help, list, and live
  web commands for both providers.
- Documentation overhaul: informative `README.md` / `README.id.md` with
  shields and the Dramabox app icon (`assets/dramabox-icon.png`).
- Crypto-only support section (BNB Chain, Bitcoin, Solana, USDT ERC-20).
- Asset file: app icon extracted from the official APK.

### Fixed

- Root path handling in the token-generator service is documented as not
  servable on the hosting platform's backend framework; the `/api` surface
  remains fully functional.

## [0.0.3] — 2026-12-01

### Added

- Multi-provider architecture: `DramaboxScraper`, `WebficScraper`,
  `DramaboxWrapper`, `WebficWrapper`, and the `Dramabox` facade.
- Unified response envelope with `requestId`, `timing`, `cache`,
  `pagination`, and `changelog`.
- Automatic token generation with sapi host rotation, proxy support, and
  fallback to the zhadevv Token Generator.
- `Downloader` with HTTP range chunks, `.part` resume, and progress events.
- CLI `zdb` / `zhadev-dramabox` (web/api modes, per-provider commands,
  JSON/table output, save-to-file).
- Multi-language docs (`docs/en`, `docs/id`).
- Tests: unit (args, response envelope) and integration (downloader).

### Fixed

- Token generation failure with HTTP 403 now falls back to the token
  generator service instead of failing hard.
- Gzip/brotli responses are decoded manually to avoid parse failures.
- Redirects are followed for web scraping.

## [0.0.2] — 2025-09-27

Initial npm release of the rewritten library.

### Added

- Full rewrite: modular ESM-first architecture.
- Node native `https` module with a WAF-friendly TLS profile (replaces axios).
- New endpoints: `getForYou`, `getDubIndo`, `getRandomDrama`,
  `getComingSoon`, `getPopularSearch`, `getTrending`, `getHomepage`,
  `getRelatedDramas`, `getEpisodeDetails`, `advancedSearch`,
  `getDramaDetailV2`.
- Automatic token generation with device impersonation.
- Built-in caching, rate limiting, and retries.
- TypeScript definitions.
- Deprecated `regexdRequest` (regexd.com no longer resolves).

## [0.0.1] — 2025-08-01

First release. Simple headerless scraper with basic endpoints:

- `getToken`, `getLatest`, `getVip`, `getDramaDetail`, `getChapters`,
  `getStreamUrl`, `getDramaList`, `getCategories`, `getBooksByCategory`,
  `getRecommendedBooks`, `searchDramaIndex`, `searchDrama`,
  `suggestSearch`, `batchDownload`, `clearCache`, `getCacheStats`,
  `getConfig`, `ping`.
