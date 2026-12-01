# 2. WebficScraper

Scrapes `webfic.com` pages. No authentication.

## Methods

| Method | Params | Returns (data) |
| --- | --- | --- |
| `langList()` | | string[] |
| `home(lang?)` | lang | `{ sections }` |
| `channel(lang?)` | lang | `{ position, page, pages, books }` |
| `genreList(lang?)` | lang | array `{ id, name, replaceName, checked }` |
| `genre(genreId?, pageNo?, lang?)` | genreId, pageNo, lang | `{ typeTwoId, typeTwoName, page, pages, results }` |
| `search(keyword, pageNo?, lang?)` | keyword, pageNo, lang | `{ page, pages, total, sValue, isEmpty, books }` |
| `info(bookId, lang?)` | bookId, lang | `{ info, firstChapterId, recommends, languages }` |
| `chapterList(bookId, pageNo?, lang?)` | bookId, pageNo, lang | `{ bookId, firstChapterId, page, totalPage, chapters }` |
| `stream(bookId, chapterNum, lang?)` | bookId, chapterNum, lang | `{ chapter, book }` |

WebFic content is text-based; `stream` returns the chapter body (`content`,
`previewContent`, `price`, `unlock`).
