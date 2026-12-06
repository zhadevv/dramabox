# DramaboxWrapper — Methods

## Session

| Method | Params | Description |
| --- | --- | --- |
| `getToken()` | | Token + device identity |
| `ping()` | | Validate token generation |

## Feed

| Method | Params | Description |
| --- | --- | --- |
| `getLatest(pageNo?)` | pageNo | Latest |
| `getTrending()` | | Trending |
| `getHomepage()` | | Combined homepage |
| `getForYou(pageNo?)` | pageNo | Personalized |
| `getRecommendedBooks()` | | Recommended |
| `getRandomDrama()` | | Random |
| `getComingSoon()` | | Coming soon |
| `getPopularSearch()` | | Popular search |
| `getVip()` | | VIP |

## Browse

| Method | Params | Description |
| --- | --- | --- |
| `getDramaList(pageNo?, pageSize?)` | pageNo, pageSize | List |
| `getCategories(pageNo?, pageSize?)` | pageNo, pageSize | Categories |
| `getBooksByCategory(typeTwoId?, pageNo?, pageSize?)` | typeTwoId, pageNo, pageSize | By category |
| `getDubIndo(classify?, page?, pageSize?)` | classify, page, pageSize | Indonesian dub |

## Detail

| Method | Params | Description |
| --- | --- | --- |
| `getDramaDetail(bookId)` | bookId | Detail v1 |
| `getDramaDetailV2(bookId)` | bookId | Detail v2 |
| `getRelatedDramas(bookId)` | bookId | Related |

## Chapters

| Method | Params | Description |
| --- | --- | --- |
| `getChapters(bookId)` | bookId | Episodes |
| `getEpisodeDetails(bookId, episodeIndex)` | bookId, episodeIndex (or chapterId) | Episode + prev/next |
| `getStreamUrl(bookId, episode)` | bookId, episode (or chapterId), optional quality | Video URL |
| `batchDownload(bookId)` | bookId, options { quality } | All episodes |

## Search

| Method | Params | Description |
| --- | --- | --- |
| `searchDramaIndex()` | | Hot index |
| `searchDrama(keyword, pageNo?, pageSize?)` | keyword, pageNo, pageSize | Search |
| `suggestSearch(keyword)` | keyword | Suggestions |
| `advancedSearch(keyword?, filters?)` | keyword, filters | Advanced |

## Video decrypt

| Method | Params | Description |
| --- | --- | --- |
| `decryptUrlVideo(url, options?)` | url, options.outFile | Aliyun decrypt |

## Auth

| Method | Params | Description |
| --- | --- | --- |
| `login(credentials?)` | credentials | Webfic login attempt |
| `register(payload?)` | payload | Webfic register attempt |

## Utility

| Method | Description |
| --- | --- |
| `getConfig()` | Config |
| `clearCache()` | Clear cache |
| `getCacheStats()` | Cache stats |

Detailed docs: [METHODS/](METHODS/)
