# WebficWrapper

Pembungkus API JSON `webfic.com`. Endpoint publik bekerja tanpa token.

```js
import { WebficWrapper } from '@zhadev/dramabox';
const ww = new WebficWrapper({ language: 'in' });
const categories = await ww.getCategories();
```

## Referensi

- [Tabel method](METHOD.md)
- Dokumentasi per-method: [METHODS/](METHODS/)
