# DramaboxScraper

Web scraper for `dramaboxdb.com` public pages. No authentication.

## Quick start

```js
import { DramaboxScraper } from '@zhadev/dramabox';

const web = new DramaboxScraper({ language: 'in' });
const home = await web.home('in');
const detail = await web.info(41000109100, 'in');
const stream = await web.stream(41000109100, 1, 'in');
```

## Reference

- [Method table](METHOD.md)
- Per-method docs: [METHODS/](METHODS/)

## Notes

- Uses `_next/data` JSON endpoints.
- Follows redirects automatically.
- Supports proxy via `config.proxy` or constructor.
