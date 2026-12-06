# Providers

Five provider classes are available.

| Provider | Type | Auth | Host |
| --- | --- | --- | --- |
| DramaboxScraper | scraper | none | dramaboxdb.com |
| DramaboxWrapper | wrapper | token bootstrap + fallback | sapi.dramaboxdb.com |
| WebficScraper | scraper | none | webfic.com |
| WebficWrapper | wrapper | none/incomplete | webfic.com API |
| MeloloWrapper | wrapper | static profile + BYOH | api.tmtreader.com |

## Reference layout

Each provider folder contains:

- `INDEX.md` — overview and quick start.
- `METHOD.md` — table of all methods.
- `AUTHENTICATION.md` — auth flow (where relevant).
- `METHODS/` — one detailed file per method.

## Links

- [DramaboxScraper](DRAMABOX-SCRAPER/INDEX.md)
- [DramaboxWrapper](DRAMABOX-WRAPPER/INDEX.md)
- [WebficScraper](WEBFIC-SCRAPER/INDEX.md)
- [WebficWrapper](WEBFIC-WRAPPER/INDEX.md)
- [MeloloWrapper](MELOLO-WRAPPER/INDEX.md)
