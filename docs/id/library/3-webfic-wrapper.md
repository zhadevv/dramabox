# 3. WebficWrapper

Pembungkus API JSON `webfic.com`. Endpoint publik bekerja tanpa token.

| Method | Parameter | Data yang dikembalikan |
| --- | --- | --- |
| `ping()` | | `{ webfic, categories }` |
| `getCategories(pageNo?, pageSize?)` | pageNo, pageSize | array kategori |
| `getBooksByCategory(typeTwoId?, pageNo?, pageSize?)` | | array buku |
| `searchDramaIndex()` | | array hot search |
| `getDramaDetailV2(bookId)` | bookId | payload detail |
| `login(credentials?)` | credentials | hasil upstream |
| `register(payload?)` | payload | hasil upstream |
| `request(endpoint, payload?, method?)` | | hasil mentah |
