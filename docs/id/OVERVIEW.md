# Ikhtisar

`@zhadev/dramabox` menyediakan lima kelas akses:

| Kelas | Sumber | Auth |
| --- | --- | --- |
| `DramaboxScraper` | halaman web dramaboxdb.com | tanpa |
| `WebficScraper` | halaman web webfic.com | tanpa |
| `DramaboxWrapper` | API mobile sapi | token otomatis |
| `WebficWrapper` | API JSON webfic | tanpa/belum lengkap |
| `MeloloWrapper` | API Melolo | profil statis + BYOH |

## Envelope respons

Semua method mengembalikan:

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

Error mengganti `data` dengan `null` dan mengisi `error`.

## Strategi token

- Dramabox: tiruan perangkat + bootstrap RSA-SHA256, rotasi host, dan
  fallback otomatis ke Generator Token zhadevv (`config.tokenFallbackUrl`).
- Melolo: tanpa token bootstrap; header anti-bot ByteDance dihasilkan
  native. Wrapper mengirim profil perangkat statis dan mengizinkan override
  header (BYOH).

## Modul

- `src/core/` — config, http, request, auth, cache, errors, base provider.
- `src/providers/` — dramabox, webfic, melolo + registry.
- `src/facade/` — `Dramabox` gabungan.
- `src/downloader/` — downloader range/resume.
- `src/cli/` — CLI.
- `src/types/` — definisi TypeScript.
