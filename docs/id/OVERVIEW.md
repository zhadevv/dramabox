# Ikhtisar

`@zhadev/dramabox` menyediakan empat pola akses konten Dramabox:

1. Scraping web `dramaboxdb.com` (`DramaboxScraper`).
2. Scraping web `webfic.com` (`WebficScraper`).
3. Pembungkus API mobile (`DramaboxWrapper`) dengan bootstrap token otomatis.
4. Pembungkus API JSON WebFic (`WebficWrapper`).

Semua respons memakai envelope stabil:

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

## Strategi token

`DramaboxWrapper` menghasilkan token dengan meniru aplikasi Android. Ia mencoba
semua host sapi yang dikenal; jika semua gagal, ia fallback ke API token
Vercel (`vercelTokenUrl`). Kedua jalur mendukung proxy.
