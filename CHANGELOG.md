# Changelog

All notable changes to this project are documented in this file. Format based
on [Keep a Changelog](https://keepachangelog.com/), and this project adheres
to [Semantic Versioning](https://semver.org/).

## [0.0.5] — Unreleased

### Added

- `DramaboxWrapper.decryptUrlVideo(url, options?)` — decrypts Aliyun-encrypted
  video URLs (`*.encrypt.mp4?...etavirp_nuyila=1`). Derives the media key via
  the private Aliyun metadata (master-key AES-128-CBC, MD5-handshake key
  derivation) and decrypts each video/audio sample in-place with
  AES-128-ECB. Optional `options.outFile` writes the decrypted bytes to disk.
- Unit tests covering Aliyun key derivation and `PrivateKeyUri` metadata
  extraction.

## [0.0.4] — 2026-12-01

### Added

- Workflow CI library: `.github/workflows/ci.yml` (matrix Node 18/20/22,
  lint, test, build, CLI smoke) and manual `publish.yml` for npm releases.
- E2E CLI suite (`tests/e2e/cli.test.js`): version, help, list, and live
  web commands for both providers.
- Documentation overhaul: informative `README.md` / `README.id.md` with
  shields and the Dramabox app icon (`assets/dramabox-icon.png`).
- Support section with QRIS (`assets/qris.png`), PayPal, Solana, USDT, BNB,
  and Bitcoin donation placeholders.
- Asset files: app icon extracted from the official APK and QRIS placeholder.

### Fixed

- Root path handling in the token-generator service is documented as not
  servable on the Vercel backend framework; the `/api` surface remains fully
  functional.

## [0.0.3] — 2026-12-01

### Added

- Multi-provider architecture: `DramaboxScraper`, `WebficScraper`,
  `DramaboxWrapper`, `WebficWrapper`, and the `Dramabox` facade.
- Unified response envelope with `requestId`, `timing`, `cache`,
  `pagination`, and `changelog`.
- Automatic token generation with sapi host rotation, proxy support, and
  fallback to the Vercel token API.
- `Downloader` with HTTP range chunks, `.part` resume, and progress events.
- CLI `zdb` / `zhadev-dramabox` (web/api modes, per-provider commands,
  JSON/table output, save-to-file).
- Multi-language docs (`docs/en`, `docs/id`).
- Tests: unit (args, response envelope) and integration (downloader).

### Fixed

- Token generation failure with HTTP 403 now falls back to the Vercel token
  service instead of failing hard.
- Gzip/brotli responses are decoded manually to avoid parse failures.
- Redirects are followed for web scraping.

## [0.0.2] — 2025-09-XX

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

## [0.0.1] — 2025-08-XX

First release. Simple headerless scraper with basic endpoints:

- `getToken`, `getLatest`, `getVip`, `getDramaDetail`, `getChapters`,
  `getStreamUrl`, `getDramaList`, `getCategories`, `getBooksByCategory`,
  `getRecommendedBooks`, `searchDramaIndex`, `searchDrama`,
  `suggestSearch`, `batchDownload`, `clearCache`, `getCacheStats`,
  `getConfig`, `ping`.
