# Roadmap

This document outlines the planned work for upcoming releases. Items are
ordered by priority and are subject to change based on feedback.

## Current status

| Version | Status |
| --- | --- |
| v0.0.1 | Released (initial scraper) |
| v0.0.2 | Released (rewrite, mobile API, token bootstrap) |
| v0.0.3 | Released (multi-provider architecture, CLI, downloader, token fallback) |
| v0.0.4 | Prepared locally (docs overhaul, CI workflows, e2e CLI, crypto-only support) |
| v0.0.5 | Planned (see below) |

---

## v0.0.5 — Melolo provider & ecosystem hardening

### 1. MeloloWrapper (new provider)

Melolo is a mobile-only app (no public website). Access requires reverse
engineering the mobile API, in the same way `DramaboxWrapper` was built.

#### Phase A — Research (blocking)

- [ ] Obtain the latest Melolo APK (mirror) and decompile with jadx.
- [ ] Identify API base hosts and endpoints (bootstrap, feed, detail,
      chapters, search, auth).
- [ ] Extract the signing scheme and key (RSA / HMAC / plain).
- [ ] Extract the device/header profile (Android + iOS variants).
- [ ] Check WAF behavior from datacenter vs residential IPs.
- [ ] Document findings in `docs/en/providers/melolo.md` and
      `docs/id/providers/melolo.md`.

Deliverable: a research note with verified endpoints, headers, and a
working token bootstrap.

#### Phase B — Implementation

- [ ] Add `src/providers/melolo/` mirroring the `dramabox` structure
      (constants, endpoints, wrapper, parsers).
- [ ] Implement `MeloloWrapper` with automatic token bootstrap using the
      same `core/auth` utilities where possible.
- [ ] Reuse the proxy + `config.tokenFallbackUrl` fallback pattern.
- [ ] Register in `src/providers/registry.js` and expose in
      `src/index.js` + TypeScript definitions.
- [ ] Add CLI handlers under `zdb api melolo ...` and `zdb web melolo ...`
      (if a web surface is discovered later).

#### Phase C — Tests & docs

- [ ] Unit tests for Melolo device profile, signing, and response mapping.
- [ ] Integration tests for real endpoints (live, guarded).
- [ ] E2E CLI tests.
- [ ] README provider table + per-provider docs.

### 2. Ecosystem hardening

- [ ] Full per-command docs (`docs/en/commands/`, `docs/id/commands/`).
- [ ] Document `config.tokenFallbackUrl` self-hosting in the token
      generator repo.
- [ ] Improve error taxonomy (dedicated codes for WAF block, invalid
      token, upstream timeouts).
- [ ] Add `--format=csv|yaml` output support to the CLI.
- [ ] Add a `zdb doctor` network check that distinguishes IP-level blocks
      from header-level rejections.

### 3. Quality gates

- [ ] Enforce 100% lint cleanliness in CI.
- [ ] Add coverage reporting (vitest coverage) with a minimum threshold.
- [ ] Add a release checklist (`scripts/release.sh`) preparing
      `npm publish` for maintainers.

---

## Not yet planned (backlog)

- Browser build (IIFE) reintroduction — dropped during the v0.0.3
  refactor; revisit if there is demand.
- Web socket / live updates for downloads.
- Plugins system for community providers (e.g. ReelShort, Dramabox
  clones).
- Official Docker image for the token generator service.

---

## How to contribute

- Open an issue for research findings or provider requests.
- Follow `CONTRIBUTING.md` and the PR template.
- Keep changelog entries transparent (one per fix/feature).
