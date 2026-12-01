# Changelog

## 0.0.3 — 2026-12-01

Major refactor from 0.0.2.

### Added

- Multi-provider architecture: `DramaboxScraper`, `WebficScraper`,
  `DramaboxWrapper`, `WebficWrapper`, and `Dramabox` facade.
- Unified response envelope with timing, cache, pagination, and changelog.
- Automatic token generation with host rotation, proxy support, and Vercel
  fallback.
- `Downloader` with HTTP range chunks, resume via `.part` files, and progress
  events.
- CLI `zdb` / `zhadev-dramabox` with modes `web` and `api`, per-provider
  commands, JSON/table output, save-to-file, and common flags.
- Multi-language docs (`docs/en`, `docs/id`).
- Tests: unit (args, response envelope, downloader integration).

### Fixed

- Token generation failure (403) now falls back to the Vercel token service
  instead of failing hard.
- Gzip/brotli responses are decoded manually, avoiding parse failures.
- Redirects are followed for web scraping.
