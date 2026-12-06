# Roadmap

This document outlines the planned work for upcoming releases. Items are
ordered by priority and are subject to change based on feedback.

## Current status

| Version | Status |
| --- | --- |
| v0.0.1 | Released (initial scraper) |
| v0.0.2 | Released (rewrite, mobile API, token bootstrap) |
| v0.0.3 | Released (multi-provider architecture, CLI, downloader, token fallback) |
| v0.0.4 | Released (docs overhaul, CI workflows, e2e CLI, crypto-only support) |
| v0.0.5 | In development (MeloloWrapper, decryptUrlVideo, docs restructure) |

---

## v0.0.5 — Melolo provider & ecosystem hardening

### 1. MeloloWrapper (new provider)

Melolo is a mobile-only app (no public website). Access relies on a static
device profile + BYOH headers; no bootstrap token.

#### Phase A — Research

- [x] Obtain Melolo APK 5.5.6 and decompile with jadx.
- [x] Identify API hosts and endpoints (135 endpoints discovered).
- [x] Extract device/header profile (ByteDance anti-bot headers).
- [x] Document findings in `docs/{en,id}/providers/MELOLO-WRAPPER/`.

#### Phase B — Implementation

- [x] Add `src/providers/melolo/` (constants, endpoints, wrapper).
- [x] Implement `MeloloWrapper` with static profile + BYOH.
- [x] Register in `src/providers/registry.js`, expose in `src/index.js` +
      TypeScript definitions.
- [x] Add CLI handlers under `zdb api melolo ...`.

#### Phase C — Tests & docs

- [x] Unit tests for MeloloWrapper.
- [ ] Integration tests for real endpoints (live, guarded).
- [x] README provider table + per-provider docs (+ full docs restructure).

### 2. Ecosystem hardening

- [x] Full per-command docs (`docs/{en,id}/commands/`).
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
