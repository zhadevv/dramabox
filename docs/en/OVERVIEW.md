# Overview

`@zhadev/dramabox` provides access to Dramabox content through five classes:

| Class | Source | Auth |
| --- | --- | --- |
| `DramaboxScraper` | dramaboxdb.com web pages | none |
| `WebficScraper` | webfic.com web pages | none |
| `DramaboxWrapper` | mobile sapi API | automatic token |
| `WebficWrapper` | webfic JSON API | none/incomplete |
| `MeloloWrapper` | Melolo API | static profile + BYOH |

## Response envelope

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

Errors replace `data` with `null` and fill `error`.

## Token strategy

- Dramabox: device impersonation + RSA-SHA256 bootstrap, host rotation, and
  automatic fallback to the zhadevv Token Generator
  (`config.tokenFallbackUrl`).
- Melolo: no bootstrap token; ByteDance anti-bot headers are native-generated.
  The wrapper ships a static device profile and allows header overrides
  (BYOH).

## Modules

- `src/core/` — config, http, request, auth, cache, errors, base provider.
- `src/providers/` — dramabox, webfic, melolo + registry.
- `src/facade/` — combined `Dramabox`.
- `src/downloader/` — range/resume downloader.
- `src/cli/` — CLI.
- `src/types/` — TypeScript definitions.
