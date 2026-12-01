# 1. DramaboxScraper

Scrapes `dramaboxdb.com` via `_next/data` JSON. No authentication.

## Constructor

```js
new DramaboxScraper({ language, host, proxy, timeout, verbose, cacheTTL })
```

## Methods

| Method | Params | Returns (data) |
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

## Example

```js
const scraper = new DramaboxScraper({ language: 'in' });
const detail = await scraper.info('41000109100', 'in');
console.log(detail.data.chapters.length); // episodes
```
