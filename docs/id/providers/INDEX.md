# Provider

Lima kelas provider tersedia.

| Provider | Tipe | Auth | Host |
| --- | --- | --- | --- |
| DramaboxScraper | scraper | tanpa | dramaboxdb.com |
| DramaboxWrapper | wrapper | token bootstrap + fallback | sapi.dramaboxdb.com |
| WebficScraper | scraper | tanpa | webfic.com |
| WebficWrapper | wrapper | tanpa/belum lengkap | API webfic.com |
| MeloloWrapper | wrapper | profil statis + BYOH | api.tmtreader.com |

## Tata letak referensi

Setiap folder provider berisi:

- `INDEX.md` — ikhtisar dan mulai cepat.
- `METHOD.md` — tabel semua method.
- `AUTHENTICATION.md` — alur auth (jika relevan).
- `METHODS/` — satu file detail per method.

## Tautan

- [DramaboxScraper](DRAMABOX-SCRAPER/INDEX.md)
- [DramaboxWrapper](DRAMABOX-WRAPPER/INDEX.md)
- [WebficScraper](WEBFIC-SCRAPER/INDEX.md)
- [WebficWrapper](WEBFIC-WRAPPER/INDEX.md)
- [MeloloWrapper](MELOLO-WRAPPER/INDEX.md)
