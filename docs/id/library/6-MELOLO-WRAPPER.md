# 6. MeloloWrapper

Pembungkus API Melolo (`com.worldance.drama`) dengan profil perangkat statis
dan override header (BYOH). Tanpa token bootstrap.

```js
import { MeloloWrapper } from '@zhadev/dramabox';
const melolo = new MeloloWrapper({ language: 'en' });
const categories = await melolo.categories();
const video = await melolo.videoDetail('7498275267933113345');
```

Method: `langList`, `ping`, `categories`, `search`, `suggest`,
`bookDetail`, `directory`, `videoDetail`, `multiVideoDetail`, `videoModel`.
