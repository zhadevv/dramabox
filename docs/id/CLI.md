# CLI

```
zdb <mode> <provider> <command> [args] [flags]
```

Mode: `web` (scraper), `api` (wrapper).
Provider: `dramabox`, `webfic`, `melolo`.

## Contoh

```bash
zdb web dramabox home --lang=in --json
zdb web dramabox info 41000109100 --lang=in
zdb web webfic chapter-list 21000205228 --lang=in
zdb api dramabox ping --lang=in
zdb api dramabox search "cinta" --page=1 --lang=in
zdb api melolo categories
zdb web dramabox stream 41000109100 1 --download
```

## Flag umum

| Flag | Makna |
| --- | --- |
| `--lang=<code>` | Bahasa (en/in/...) |
| `--json` / `--dumb-json` | JSON rapi / minified |
| `--save=<path>` | Tulis output ke file |
| `--timeout=<ms>` | Timeout request |
| `--retry=<n>` | Retry |
| `--proxy=<url>` | Proxy (http/https/socks5) |
| `--cookie=<str>` | Cookie (mode web) |
| `--page=<n>` | Halaman |
| `--page-size=<n>` | Ukuran halaman |
| `--download` | Unduh hasil stream |
| `--quiet` / `--verbose` | Logging |
| `--no-color` | Nonaktifkan ANSI |
| `--help` / `--version` | Bantuan / versi |
| `list` / `doctor` | Perintah utilitas |

Lihat `commands/WEB.md` dan `commands/API.md`.
