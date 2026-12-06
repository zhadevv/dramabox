# 2. DramaboxScraper

Web scraper for `dramaboxdb.com` public pages. No authentication.

```js
import { DramaboxScraper } from '@zhadev/dramabox';

const web = new DramaboxScraper({ language: 'in' });
const home = await web.home('in');
```

Methods: `langList`, `home`, `genreList`, `genre`, `channel`,
`channelList`, `search`, `cast`, `info`, `stream`.

See `providers/DRAMABOX-SCRAPER/` for full reference.
