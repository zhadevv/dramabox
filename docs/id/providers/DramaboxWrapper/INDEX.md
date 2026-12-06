# DramaboxWrapper

Pembungkus API mobile Dramabox (`sapi.dramaboxdb.com`). Mencakup seluruh
permukaan API dengan bootstrap token otomatis serta dukungan proxy/fallback.

## Constructor

```js
new DramaboxWrapper({ language, proxy, timeout, verbose, cookie, cacheTTL });
```

## Kemampuan

- Token otomatis: tiruan perangkat + bootstrap RSA-SHA256.
- Rotasi host di semua host sapi; fallback ke Generator Token zhadevv ketika
  semua host gagal.
- Dukungan proxy (http/https/socks5).
- Dekripsi video Aliyun via `decryptUrlVideo`.

## Mulai cepat

```js
import { DramaboxWrapper } from '@zhadev/dramabox';

const api = new DramaboxWrapper({ language: 'in' });
const ping = await api.ping();
const latest = await api.getLatest(1);
const chapters = await api.getChapters(41000109100);
```

Lihat [METHOD.md](METHOD.md) untuk referensi method lengkap.

## Format respons

Semua method mengembalikan envelope standar; lihat `docs/id/OVERVIEW.md`.
