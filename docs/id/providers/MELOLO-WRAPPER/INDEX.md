# MeloloWrapper

Pembungkus API Melolo (`com.worldance.drama`). Tanpa token bootstrap; profil
perangkat statis dengan opsi override header (BYOH).

```js
import { MeloloWrapper } from '@zhadev/dramabox';
const melolo = new MeloloWrapper({ language: 'en' });
const categories = await melolo.categories();
const video = await melolo.videoDetail('7498275267933113345');
```

## Referensi

- [Tabel method](METHOD.md)
- [Authentication](AUTHENTICATION.md)
- Dokumentasi per-method: [METHODS/](METHODS/)
