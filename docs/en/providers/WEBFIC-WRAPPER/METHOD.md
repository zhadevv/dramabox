# WebficWrapper — Methods

| Method | Params | Description |
| --- | --- | --- |
| `ping()` | | Liveness |
| `getCategories(pageNo?, pageSize?)` | pageNo, pageSize | Categories |
| `getBooksByCategory(typeTwoId?, pageNo?, pageSize?)` | typeTwoId, pageNo, pageSize | By category |
| `searchDramaIndex()` | | Hot search |
| `getDramaDetailV2(bookId)` | bookId | Detail v2 |
| `stream(bookId, chapterId)` | bookId, chapterId, lang | Chapter content (via scraper) |
| `login(credentials?)` | credentials | Login attempt |
| `register(payload?)` | payload | Register attempt |
| `request(endpoint, payload?, method?)` | endpoint, payload, method | Raw endpoint |

Detailed docs: [METHODS/](METHODS/)
