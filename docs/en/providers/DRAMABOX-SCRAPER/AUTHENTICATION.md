# DramaboxScraper — Authentication

No authentication is required. All data is read from public `dramaboxdb.com`
pages (Next.js `_next/data` JSON).

Optional hardening:

- `--cookie` / `options.cookie` — pass a browser cookie if pages ever
  require it (e.g. region/content gating).
- Proxy support via `config.proxy` or `options.proxy`.
