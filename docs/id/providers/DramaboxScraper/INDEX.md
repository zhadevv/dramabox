# DramaboxScraper

Scraper web `dramaboxdb.com` (halaman publik, tanpa auth). Memakai endpoint
JSON `_next/data` dan `__NEXT_DATA__` jika diperlukan.

## Constructor

```js
new DramaboxScraper({ language, host, proxy, timeout, verbose, cacheTTL });
```

## Mulai cepat

```js
import { DramaboxScraper } from '@zhadev/dramabox';

const web = new DramaboxScraper({ language: 'in' });
const home = await web.home('in');
const detail = await web.info(41000109100, 'in');
const stream = await web.stream(41000109100, 1, 'in');
```

Lihat [METHOD.md](METHOD.md) untuk referensi method.
