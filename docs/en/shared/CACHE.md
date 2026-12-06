# Cache

Every provider has an internal TTL cache (node-cache based).

## Behavior

- `_cacheGet(key)` — returns cached value or undefined.
- `_cacheSet(key, value, ttl)` — stores value.
- `cache.flush()` — clears all entries.

## API

- `DramaboxWrapper.getCacheStats()` — hits/misses/keys.
- `DramaboxWrapper.clearCache()` — flushes cache + token cache.

## Notes

- Different cache keys are namespaced per provider and language.
- TTLs: default `cacheTTL` (300s), token `tokenCacheTTL` (3600s).
