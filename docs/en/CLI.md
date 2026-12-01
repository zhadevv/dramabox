# CLI reference

```
zdb <mode> <provider> <command> [args] [flags]
```

Modes: `web` (scrapers), `api` (wrappers).
Providers: `dramabox`, `webfic`.

## zdb web dramabox

| Command | Args | Flags |
| --- | --- | --- |
| `lang-list` | | `--lang` |
| `home` | | `--lang` |
| `channel <slug>` | slug | `--page`, `--lang` |
| `channel-list` | | `--lang` |
| `genre <id>` | genreId | `--page`, `--lang` |
| `genre-list` | | `--lang` |
| `search <keyword>` | keyword | `--page`, `--lang` |
| `cast <id>` | castId | `--page`, `--lang` |
| `info <bookId>` | bookId | `--lang` |
| `stream <bookId> <ep>` | bookId, ep | `--lang`, `--download`, `--quality` |

## zdb web webfic

| Command | Args | Flags |
| --- | --- | --- |
| `lang-list` | | `--lang` |
| `home` | | `--lang` |
| `channel` | | `--page`, `--lang` |
| `genre-list` | | `--lang` |
| `genre <id>` | genreId | `--page`, `--lang` |
| `search <keyword>` | keyword | `--page`, `--lang` |
| `info <bookId>` | bookId | `--lang` |
| `chapter-list <bookId>` | bookId | `--page`, `--lang` |
| `stream <bookId> <chapter>` | bookId, chapter | `--lang` |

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

## Global flags

| Flag | Meaning |
| --- | --- |
| `--lang=<code>` | language (en/in/...) |
| `--json` / `--dumb-json` | pretty / minified JSON output |
| `--save=<path>` | write output to file |
| `--timeout=<ms>` | request timeout |
| `--retry=<n>` | retries |
| `--proxy=<url>` | http/https/socks5 proxy |
| `--cookie=<str>` | cookie (web mode) |
| `--page=<n>` | page number |
| `--page-size=<n>` | page size |
| `--limit=<n>` | client-side limit |
| `--download` | download stream result |
| `--quality=<q>` | preferred quality |
| `--quiet` / `--verbose` | logging |
| `--no-color` | disable ANSI colors |
| `--help` / `--version` | help / version |
| `list` / `doctor` | root utility commands |
