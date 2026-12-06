# 6. MeloloWrapper

API wrapper for Melolo (`com.worldance.drama`) with a static device profile
and BYOH header overrides. No bootstrap token.

```js
import { MeloloWrapper } from '@zhadev/dramabox';

const melolo = new MeloloWrapper({ language: 'en' });
const categories = await melolo.categories();
const video = await melolo.videoDetail('7498275267933113345');
```

Methods: `langList`, `ping`, `categories`, `search`, `suggest`,
`bookDetail`, `directory`, `videoDetail`, `multiVideoDetail`, `videoModel`.

See `providers/MELOLO-WRAPPER/` for full reference.
