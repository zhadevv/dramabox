# Overview

`@zhadev/dramabox` provides four access patterns to Dramabox content:

1. Web scraping of `dramaboxdb.com` (`DramaboxScraper`).
2. Web scraping of `webfic.com` (`WebficScraper`).
3. Mobile API wrapper (`DramaboxWrapper`) with automatic token bootstrap.
4. WebFic JSON API wrapper (`WebficWrapper`).

All responses use a stable envelope:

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

## Token strategy

`DramaboxWrapper` generates tokens by impersonating the Android app. It tries
all known sapi hosts; if every host fails it falls back to the Vercel token
API (`vercelTokenUrl`). Both paths support proxies.
