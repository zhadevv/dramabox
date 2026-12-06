# 5. DramaboxWrapper

Pembungkus API mobile (`sapi.dramaboxdb.com`) dengan bootstrap token otomatis
dan fallback ke Generator Token zhadevv.

```js
import { DramaboxWrapper } from '@zhadev/dramabox';
const api = new DramaboxWrapper({ language: 'in' });
const ping = await api.ping();
const latest = await api.getLatest(1);
```

Grup: sesi, feed, jelajah, detail, bab, pencarian, dekripsi video, auth,
utilitas.
