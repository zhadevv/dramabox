# 4. WebficWrapper

Pembungkus API JSON `webfic.com`. Endpoint publik bekerja tanpa token.

```js
import { WebficWrapper } from '@zhadev/dramabox';
const ww = new WebficWrapper({ language: 'in' });
const categories = await ww.getCategories();
```

Method: `ping`, `getCategories`, `getBooksByCategory`, `searchDramaIndex`,
`getDramaDetailV2`, `login`, `register`, `request`.
