# Token Generator API (by zhadevv)

Hosted token generator for the Dramabox mobile API. Used as an automatic
fallback when direct sapi bootstrap fails.

## Base URL

```
https://zhadev-generator.vercel.app
```

## Endpoints

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/health` | Liveness |
| GET | `/api/status` | Service status |
| GET | `/api/dramabox/langList` | Supported languages |
| POST | `/api/dramabox/generate-token` | Generate token session |
| POST | `/api/dramabox/ping` | Validate session |
| POST | `/api/dramabox/sign` | Full upstream headers |

## Generate token

```
POST /api/dramabox/generate-token
```

Body (all optional; default Xiaomi profile):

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

Example:

```bash
curl -X POST https://zhadev-generator.vercel.app/api/dramabox/generate-token \
  -H "Content-Type: application/json" \
  -d '{"language":"in"}'
```

Response:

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

Returns full upstream headers + signing template.

## Rate limits

- Without proxy: 5 requests/hour per IP.
- With a valid proxy: 5/minute and 30/hour per proxy.
- Repeated abuse triggers a progressive ban ladder (60m → 1d → 3d → 7d →
  14d → 30d), reset after 24h of inactivity.

## Library integration

```js
import { updateConfig } from '@zhadev/dramabox';
updateConfig({ tokenFallbackUrl: 'https://zhadev-generator.vercel.app/api/dramabox/generate-token' });
```

The fallback triggers only when all sapi hosts fail.
