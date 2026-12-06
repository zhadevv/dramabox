# 4. WebficWrapper

JSON API wrapper for `webfic.com`. Public endpoints work without token.

```js
import { WebficWrapper } from '@zhadev/dramabox';

const ww = new WebficWrapper({ language: 'in' });
const categories = await ww.getCategories();
```

Methods: `ping`, `getCategories`, `getBooksByCategory`, `searchDramaIndex`,
`getDramaDetailV2`, `login`, `register`, `request`.

See `providers/WEBFIC-WRAPPER/` for full reference.
