# Referensi CLI

```
zdb <mode> <provider> <command> [args] [flags]
```

Mode: `web` (scraper), `api` (wrapper).
Provider: `dramabox`, `webfic`.

## zdb web dramabox

`lang-list`, `home`, `channel <slug>` (`--page`, `--lang`),
`channel-list`, `genre <id>`, `genre-list`, `search <keyword>`,
`cast <id>`, `info <bookId>`, `stream <bookId> <ep>`.

## zdb web webfic

`lang-list`, `home`, `channel`, `genre-list`, `genre <id>`,
`search <keyword>`, `info <bookId>`, `chapter-list <bookId>`,
`stream <bookId> <chapter>`.

## zdb api dramabox

Auth: `ping`, `get-token`, `login`, `register`.
Feed: `latest`, `trending`, `homepage`, `for-you`, `recommended`, `random`,
`coming-soon`, `popular-search`, `vip`.
Browse: `list`, `categories`, `category <id>`, `dub-indo`.
Detail: `detail <bookId>`, `detail-v2 <bookId>`, `related <bookId>`.
Chapters: `chapters <bookId>`, `episode <bookId> <ep>`,
`stream-url <bookId> <ep>`, `batch-download <bookId>`.
Search: `search-index`, `search <keyword>`, `suggest <keyword>`,
`advanced-search`.
Utility: `config`, `cache-stats`, `clear-cache`.

## zdb api webfic

`ping`, `login`, `register`, `categories`, `category <id>`,
`detail-v2 <bookId>`, `search-index`.

## Flag global

`--lang=<code>`, `--json`, `--dumb-json`, `--save=<path>`,
`--timeout=<ms>`, `--retry=<n>`, `--proxy=<url>`, `--cookie=<str>`,
`--page=<n>`, `--page-size=<n>`, `--limit=<n>`, `--download`,
`--quality=<q>`, `--quiet`, `--verbose`, `--no-color`, `--help`,
`--version`, `list`, `doctor`.
