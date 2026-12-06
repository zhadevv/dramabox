# WebficWrapper

JSON API wrapper for `webfic.com`. Public endpoints work without a token.

## Quick start

```js
import { WebficWrapper } from '@zhadev/dramabox';

const ww = new WebficWrapper({ language: 'in' });
const categories = await ww.getCategories();
```

## Reference

- [Method table](METHOD.md)
- Per-method docs: [METHODS/](METHODS/)
