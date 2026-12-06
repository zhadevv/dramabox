# DramaboxWrapper

Pembungkus API mobile (`sapi.dramaboxdb.com`) dengan bootstrap token otomatis
dan fallback ke Generator Token zhadevv.

```js
import { DramaboxWrapper } from '@zhadev/dramabox';
const api = new DramaboxWrapper({ language: 'in' });
const ping = await api.ping();
const latest = await api.getLatest(1);
```

## Referensi

- [Tabel method](METHOD.md)
- [Authentication](AUTHENTICATION.md)
- Dokumentasi per-method: [METHODS/](METHODS/)
