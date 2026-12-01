# 3. WebficWrapper

JSON API wrapper for `webfic.com`. Public endpoints work without token.

## Methods

| Method | Params | Returns (data) |
| --- | --- | --- |
| `ping()` | | `{ webfic, categories }` |
| `getCategories(pageNo?, pageSize?)` | pageNo, pageSize | array categories |
| `getBooksByCategory(typeTwoId?, pageNo?, pageSize?)` | | array books |
| `searchDramaIndex()` | | array hot search |
| `getDramaDetailV2(bookId)` | bookId | detail payload |
| `login(credentials?)` | credentials | upstream result |
| `register(payload?)` | payload | upstream result |
| `request(endpoint, payload?, method?)` | | raw result |
