# DramaboxWrapper

Mobile API wrapper (`sapi.dramaboxdb.com`). Automatic token bootstrap with
fallback to the zhadevv Token Generator.

## Quick start

```js
import { DramaboxWrapper } from '@zhadev/dramabox';

const api = new DramaboxWrapper({ language: 'in' });
const ping = await api.ping();
const latest = await api.getLatest(1);
const chapters = await api.getChapters(41000109100);
```

## Reference

- [Method table](METHOD.md)
- [Authentication](AUTHENTICATION.md)
- Per-method docs: [METHODS/](METHODS/)

## Groups

Session, feed, browse, detail, chapters, search, video decrypt, auth,
utility.
