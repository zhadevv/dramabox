# Cache

Setiap provider memiliki cache TTL internal (berbasis node-cache).

## Perilaku

- `_cacheGet(key)` — mengembalikan nilai cache atau undefined.
- `_cacheSet(key, value, ttl)` — menyimpan nilai.
- `cache.flush()` — membersihkan semua entri.

## API

- `DramaboxWrapper.getCacheStats()` — hits/misses/keys.
- `DramaboxWrapper.clearCache()` — flush cache + cache token.

## Catatan

- Kunci cache diberi namespace per provider dan bahasa.
- TTL: default `cacheTTL` (300 dtk), token `tokenCacheTTL` (3600 dtk).
