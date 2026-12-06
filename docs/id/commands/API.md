# CLI — Perintah API

`zdb api <provider> <command> [args] [flags]`

## dramabox

```
zdb api dramabox ping --lang=in
zdb api dramabox get-token --lang=in
zdb api dramabox login --email=user@example.com --password=xxx
zdb api dramabox register
zdb api dramabox latest --page=1
zdb api dramabox trending
zdb api dramabox homepage
zdb api dramabox for-you --page=1
zdb api dramabox recommended
zdb api dramabox random
zdb api dramabox coming-soon
zdb api dramabox popular-search
zdb api dramabox vip
zdb api dramabox list --page=1 --page-size=20
zdb api dramabox categories
zdb api dramabox category 449
zdb api dramabox dub-indo
zdb api dramabox detail 41000109100
zdb api dramabox detail-v2 41000109100
zdb api dramabox related 41000109100
zdb api dramabox chapters 41000109100
zdb api dramabox episode 41000109100 1
zdb api dramabox stream-url 41000109100 1
zdb api dramabox batch-download 41000109100
zdb api dramabox search-index
zdb api dramabox search "cinta" --page=1
zdb api dramabox suggest "cinta"
zdb api dramabox advanced-search "cinta"
zdb api dramabox config
zdb api dramabox cache-stats
zdb api dramabox clear-cache
```

## webfic

```
zdb api webfic ping
zdb api webfic categories
zdb api webfic category 449
zdb api webfic detail-v2 21000206426
zdb api webfic search-index
zdb api webfic login
zdb api webfic register
```

## melolo

```
zdb api melolo ping
zdb api melolo categories
zdb api melolo search "love"
zdb api melolo suggest "love"
zdb api melolo detail 123
zdb api melolo directory 123
zdb api melolo video-detail 7498275267933113345
zdb api melolo multi-video-detail 123,456
zdb api melolo video-model 123
```
