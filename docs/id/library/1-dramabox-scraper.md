# 1. DramaboxScraper

Men-scrape `dramaboxdb.com` via `_next/data` JSON. Tanpa autentikasi.

```js
new DramaboxScraper({ language, host, proxy, timeout, verbose, cacheTTL })
```

## Method

| Method | Parameter | Data yang dikembalikan |
| --- | --- | --- |
| `langList()` | | string[] |
| `home(lang?)` | lang | `{ bigList, smallData }` |
| `genreList(lang?)` | lang | array `{ id, name, replaceName, checked }` |
| `genre(genreId?, pageNo?, lang?)` | genreId, pageNo, lang | `{ typeTwoId, typeTwoName, page, pages, results }` |
| `channel(slug, pageNo?, lang?)` | slug, pageNo, lang | `{ positionName, page, pages, items }` |
| `channelList(lang?)` | lang | array `{ slug, name, pages }` |
| `search(keyword, pageNo?, lang?)` | keyword, pageNo, lang | `{ page, totalPage, totalNum, sValue, isEmpty, books, actors, similar }` |
| `cast(castId, pageNo?, lang?)` | castId, pageNo, lang | `{ performer, page, pages, books }` |
| `info(bookId, lang?)` | bookId, lang | `{ info, chapters, recommends, languages, tabData, sourceBookId }` |
| `stream(bookId, epNum, lang?)` | bookId, epNum, lang | `{ chapter, mp4, m3u8Url, unlock }` |
