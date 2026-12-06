# 3. WebficScraper

Scraper web `webfic.com` (publik, tanpa auth).

```js
import { WebficScraper } from '@zhadev/dramabox';
const wf = new WebficScraper({ language: 'in' });
const chapters = await wf.chapterList(21000205228, 1, 'in');
```

Method: `langList`, `home`, `channel`, `genreList`, `genre`, `search`,
`info`, `chapterList`, `stream`.
