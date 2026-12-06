# Config

Objek config global mutable.

```js
import { config, getConfig, updateConfig } from '@zhadev/dramabox';
```

## Field

| Field | Default | Deskripsi |
| --- | --- | --- |
| `baseUrl` | `https://sapi.dramaboxdb.com` | Host sapi utama |
| `alternateBaseUrls` | daftar | Host sapi alternatif |
| `webficUrl` | `https://www.webfic.com` | Host webfic |
| `dramaboxWebUrl` | `https://www.dramaboxdb.com` | Host web |
| `tokenFallbackUrl` | URL Token Generator zhadevv | Generator Token zhadevv |
| `proxy` | `''` | URL proxy |
| `defaultLanguage` | `'in'` | Bahasa default |
| `version` | `'521'` | Header versi app |
| `userAgent` | `'okhttp/4.10.0'` | Header UA |
| `timeout` | `20000` | Timeout ms |
| `maxRetries` | `2` | Retry |
| `cacheTTL` | `300` | TTL cache detik |
| `tokenCacheTTL` | `3600` | TTL cache token |
| `requestDelay` | `200` | Jeda antar request ms |
| `downloadDir` | `'./downloads'` | Direktori download default |
| `downloadConcurrency` | `3` | Download paralel |
| `chunkSize` | `1048576` | Ukuran chunk byte |

## Penggunaan

```js
updateConfig({ proxy: 'socks5://user:pass@127.0.0.1:1080', timeout: 30000 });
```
