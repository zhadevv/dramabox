# 3. WebficScraper

Web scraper for `webfic.com` public pages. No authentication.

```js
import { WebficScraper } from '@zhadev/dramabox';

const wf = new WebficScraper({ language: 'in' });
const chapters = await wf.chapterList(21000205228, 1, 'in');
```

Methods: `langList`, `home`, `channel`, `genreList`, `genre`, `search`,
`info`, `chapterList`, `stream`.

See `providers/WEBFIC-SCRAPER/` for full reference.
