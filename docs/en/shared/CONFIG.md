# Config

Global mutable config object.

```js
import { config, getConfig, updateConfig } from '@zhadev/dramabox';
```

## Fields

| Field | Default | Description |
| --- | --- | --- |
| `baseUrl` | `https://sapi.dramaboxdb.com` | Primary sapi host |
| `alternateBaseUrls` | list | Alternate sapi hosts |
| `webficUrl` | `https://www.webfic.com` | Webfic host |
| `dramaboxWebUrl` | `https://www.dramaboxdb.com` | Web host |
| `tokenFallbackUrl` | zhadevv Token Generator URL | zhadevv Token Generator |
| `proxy` | `''` | Proxy URL |
| `defaultLanguage` | `'in'` | Default language |
| `version` | `'521'` | App version header |
| `userAgent` | `'okhttp/4.10.0'` | UA header |
| `timeout` | `20000` | Timeout ms |
| `maxRetries` | `2` | Retries |
| `cacheTTL` | `300` | Cache TTL seconds |
| `tokenCacheTTL` | `3600` | Token cache TTL |
| `requestDelay` | `200` | Delay between requests ms |
| `downloadDir` | `'./downloads'` | Default download dir |
| `downloadConcurrency` | `3` | Parallel downloads |
| `chunkSize` | `1048576` | Download chunk bytes |

## Usage

```js
updateConfig({ proxy: 'socks5://user:pass@127.0.0.1:1080', timeout: 30000 });
```
