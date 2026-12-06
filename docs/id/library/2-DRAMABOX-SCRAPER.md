# 2. DramaboxScraper

Scraper web `dramaboxdb.com` (publik, tanpa auth).

```js
import { DramaboxScraper } from '@zhadev/dramabox';
const web = new DramaboxScraper({ language: 'in' });
const home = await web.home('in');
```

Method: `langList`, `home`, `genreList`, `genre`, `channel`, `channelList`,
`search`, `cast`, `info`, `stream`.
