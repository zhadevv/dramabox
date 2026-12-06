# DramaboxWrapper — Authentication

## Token bootstrap

1. Build a device profile (brand, model, os, pline, locale).
2. Sign `timestamp={ts}{body}{deviceId}{androidId}` with RSA-SHA256 using a
   private key extracted from the APK.
3. POST `/drama-box/ap001/bootstrap` to every host in order:
   - `config.baseUrl` (`sapi.dramaboxdb.com`)
   - `config.alternateBaseUrls` (`sapi.dramaboxapp.com`,
     `sapih3.dramaboxdb.com`, `sapih3.dramaboxvideo.com`)
4. The first success caches the token; the token is sent as
   `tn: Bearer ...` on later requests, re-signed each time.

## Fallback

If all hosts fail (e.g. blocked datacenter IP), the wrapper falls back to
the zhadevv Token Generator (`config.tokenFallbackUrl`).

## Proxy

Both paths honor `config.proxy` / `options.proxy` (http/https/socks5).
