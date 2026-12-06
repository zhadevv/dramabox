# MeloloWrapper

API wrapper for Melolo (`com.worldance.drama`). No bootstrap token; static
device profile with optional header overrides (BYOH).

## Quick start

```js
import { MeloloWrapper } from '@zhadev/dramabox';

const melolo = new MeloloWrapper({ language: 'en' });
const categories = await melolo.categories();
const video = await melolo.videoDetail('7498275267933113345');
```

## Reference

- [Method table](METHOD.md)
- [Authentication](AUTHENTICATION.md)
- Per-method docs: [METHODS/](METHODS/)
