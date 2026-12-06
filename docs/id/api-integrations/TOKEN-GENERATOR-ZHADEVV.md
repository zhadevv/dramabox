# API Generator Token (oleh zhadevv)

Generator token yang di-host untuk API mobile Dramabox. Fallback otomatis
ketika bootstrap sapi langsung gagal.

## Base URL

```
https://zhadev-generator.vercel.app
```

## Endpoint

| Method | Path | Deskripsi |
| --- | --- | --- |
| GET | `/api/health` | Proba kelayakan |
| GET | `/api/status` | Status layanan |
| GET | `/api/dramabox/langList` | Bahasa yang didukung |
| POST | `/api/dramabox/generate-token` | Buat sesi token |
| POST | `/api/dramabox/ping` | Validasi sesi |
| POST | `/api/dramabox/sign` | Header upstream lengkap |

## Generate token

```
POST /api/dramabox/generate-token
```

Body (semua opsional; default profil Xiaomi):

```json
{
  "language": "in",
  "device": {
    "type": "android",
    "brand": "Xiaomi",
    "md": "V2309A",
    "mf": "VIVO",
    "ov": "9",
    "srn": "900x1600",
    "build": "Build/QQ3A.200805.001",
    "locale": "in_ID",
    "pline": "ANDROID"
  },
  "proxy": { "url": "http://user:pass@host:8080" }
}
```

Contoh:

```bash
curl -X POST https://zhadev-generator.vercel.app/api/dramabox/generate-token \
  -H "Content-Type: application/json" \
  -d '{"language":"in"}'
```

Respons:

```json
{
  "success": true,
  "data": {
    "token": "...",
    "sessionToken": "...",
    "expiry": 1796207061592,
    "deviceId": "...",
    "androidId": "...",
    "source": "zhadevv"
  }
}
```

## Ping

```
POST /api/dramabox/ping
{"tokenSession": "..."}
```

## Sign

```
POST /api/dramabox/sign
{"tokenSession": "..."}
```

Mengembalikan header upstream lengkap + template penandaan.

## Rate limit

- Tanpa proxy: 5 request/jam per IP.
- Dengan proxy valid: 5/menit dan 30/jam per proxy.
- Penyalahgunaan berulang memicu tangga larangan (60m → 1h → 3h → 7h →
  14h → 30h), reset setelah 24 jam tidak aktif.

## Integrasi library

```js
import { updateConfig } from '@zhadev/dramabox';
updateConfig({ tokenFallbackUrl: 'https://zhadev-generator.vercel.app/api/dramabox/generate-token' });
```
