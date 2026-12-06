# WebficScraper

Scraper web `webfic.com` (publik, tanpa auth).

```js
import { WebficScraper } from '@zhadev/dramabox';
const wf = new WebficScraper({ language: 'in' });
const list = await wf.chapterList(21000205228, 1, 'in');
```

## Referensi

- [Tabel method](METHOD.md)
- Dokumentasi per-method: [METHODS/](METHODS/)
