# CLI

```
zdb <mode> <provider> <command> [args] [flags]
```

Modes: `web` (scrapers), `api` (wrappers).
Providers: `dramabox`, `webfic`, `melolo`.

## Examples

```bash
zdb web dramabox home --lang=in --json
zdb web dramabox info 41000109100 --lang=in
zdb web webfic chapter-list 21000205228 --lang=in
zdb api dramabox ping --lang=in
zdb api dramabox search "cinta" --page=1 --lang=in
zdb api melolo categories
zdb web dramabox stream 41000109100 1 --download
```

## Common flags

| Flag | Meaning |
| --- | --- |
| `--lang=<code>` | Language (en/in/...) |
| `--json` / `--dumb-json` | Pretty / minified JSON |
| `--save=<path>` | Write output to file |
| `--timeout=<ms>` | Request timeout |
| `--retry=<n>` | Retries |
| `--proxy=<url>` | Proxy (http/https/socks5) |
| `--cookie=<str>` | Cookie (web mode) |
| `--page=<n>` | Page |
| `--page-size=<n>` | Page size |
| `--download` | Download stream result |
| `--quiet` / `--verbose` | Logging |
| `--no-color` | Disable ANSI |
| `--help` / `--version` | Help / version |
| `list` / `doctor` | Utility commands |

See `commands/WEB.md` and `commands/API.md` for provider commands.
