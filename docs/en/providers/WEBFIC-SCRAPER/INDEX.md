# WebficScraper

Web scraper for `webfic.com` public pages. No authentication.

## Quick start

```js
import { WebficScraper } from '@zhadev/dramabox';

const wf = new WebficScraper({ language: 'in' });
const list = await wf.chapterList(21000205228, 1, 'in');
```

## Reference

- [Method table](METHOD.md)
- Per-method docs: [METHODS/](METHODS/)
