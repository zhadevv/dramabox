# 5. DramaboxWrapper

Mobile API wrapper (`sapi.dramaboxdb.com`) with automatic token bootstrap and
fallback to the zhadevv Token Generator.

```js
import { DramaboxWrapper } from '@zhadev/dramabox';

const api = new DramaboxWrapper({ language: 'in' });
const ping = await api.ping();
const latest = await api.getLatest(1);
```

Supported groups: session, feed, browse, detail, chapters, search, video
decrypt, auth, utility.

See `providers/DRAMABOX-WRAPPER/` for full reference.
