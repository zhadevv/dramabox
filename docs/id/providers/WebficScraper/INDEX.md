# WebficScraper

Scraper web `webfic.com` (halaman publik, tanpa auth). Mem-parse
`__NEXT_DATA__` dari halaman HTML.

## Constructor

```js
new WebficScraper({ language, host, proxy, timeout, verbose, cacheTTL });
```

## Mulai cepat

```js
import { WebficScraper } from '@zhadev/dramabox';

const wf = new WebficScraper({ language: 'in' });
const list = await wf.chapterList(21000205228, 1, 'in');
const chapter = await wf.stream(21000205228, 10, 'in');
```

Lihat [METHOD.md](METHOD.md) untuk referensi method.
