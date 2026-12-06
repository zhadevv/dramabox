# MeloloWrapper

Pembungkus API Melolo (`com.worldance.drama`, host `api.tmtreader.com`).
Melolo tidak punya token bootstrap; ia bergantung pada header anti-bot gaya
ByteDance. Wrapper ini mengirim profil perangkat statis dan mengizinkan
menimpa header (BYOH).

## Constructor

```js
new MeloloWrapper({ language, headers, proxy, timeout, verbose });
```

`headers` menimpa profil bawaan: `{ cookie, 'x-gorgon', 'x-argus',
'x-ladon', 'x-common-params-v2', ... }`.

## Mulai cepat

```js
import { MeloloWrapper } from '@zhadev/dramabox';

const melolo = new MeloloWrapper({ language: 'en' });
const categories = await melolo.categories();
const detail = await melolo.videoDetail('7498275267933113345');
```

Lihat [METHOD.md](METHOD.md) untuk referensi method.
