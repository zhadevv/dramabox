# WebficWrapper

Pembungkus API JSON `webfic.com`. Endpoint publik bekerja tanpa token;
endpoint auth ada tetapi mungkin memerlukan handshake web.

## Constructor

```js
new WebficWrapper({ language, cookie, proxy, timeout, verbose });
```

## Mulai cepat

```js
import { WebficWrapper } from '@zhadev/dramabox';

const ww = new WebficWrapper({ language: 'in' });
const categories = await ww.getCategories();
const detail = await ww.getDramaDetailV2(21000206426);
```

Lihat [METHOD.md](METHOD.md) untuk referensi method.
