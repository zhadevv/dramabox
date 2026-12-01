# 4. DramaboxWrapper

Mobile API wrapper. Token bootstrap is automatic (manual hosts, then Vercel
fallback).

## Methods

| Group | Methods |
| --- | --- |
| Session | `getToken()`, `ping()` |
| Feed | `getLatest(pageNo?)`, `getTrending()`, `getHomepage()`, `getForYou(pageNo?)`, `getRecommendedBooks()`, `getRandomDrama()`, `getComingSoon()`, `getPopularSearch()`, `getVip()` |
| Browse | `getDramaList(pageNo?, pageSize?)`, `getCategories(pageNo?, pageSize?)`, `getBooksByCategory(typeTwoId?, pageNo?, pageSize?)`, `getDubIndo(classify?, page?, pageSize?)` |
| Detail | `getDramaDetail(bookId)`, `getDramaDetailV2(bookId)`, `getRelatedDramas(bookId)` |
| Chapters | `getChapters(bookId)`, `getEpisodeDetails(bookId, episodeIndex)`, `getStreamUrl(bookId, episode)`, `batchDownload(bookId)` |
| Search | `searchDramaIndex()`, `searchDrama(keyword, pageNo?, pageSize?)`, `suggestSearch(keyword)`, `advancedSearch(keyword?, filters?)` |
| Auth | `login(credentials?)`, `register(payload?)` |
| Utility | `getConfig()`, `clearCache()`, `getCacheStats()` |

## Example

```js
const api = new DramaboxWrapper({ language: 'in' });
const chapters = await api.getChapters(41000109100);
const stream = await api.getStreamUrl(41000109100, 1);
```
