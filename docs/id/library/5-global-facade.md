# 5. Fasade global

`Dramabox` merangkai semua provider.

```js
import Dramabox from '@zhadev/dramabox';

const box = new Dramabox({ language: 'in' });
await box.scraper.home('in');
await box.wrapper.ping();
await box.webficScraper.chapterList(21000205228);
await box.webficWrapper.getCategories();

box.updateConfig({ proxy: 'socks5://127.0.0.1:1080' });
```
