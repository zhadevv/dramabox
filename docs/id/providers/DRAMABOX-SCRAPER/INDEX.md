# DramaboxScraper

Scraper web `dramaboxdb.com` (publik, tanpa auth).

```js
import { DramaboxScraper } from '@zhadev/dramabox';
const web = new DramaboxScraper({ language: 'in' });
const home = await web.home('in');
```

## Referensi

- [Tabel method](METHOD.md)
- [Authentication](AUTHENTICATION.md)
- Dokumentasi per-method: [METHODS/](METHODS/)
