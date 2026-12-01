# 4. DramaboxWrapper

Pembungkus API mobile. Bootstrap token otomatis (host manual, lalu fallback
Vercel).

## Method

| Grup | Method |
| --- | --- |
| Sesi | `getToken()`, `ping()` |
| Feed | `getLatest(pageNo?)`, `getTrending()`, `getHomepage()`, `getForYou(pageNo?)`, `getRecommendedBooks()`, `getRandomDrama()`, `getComingSoon()`, `getPopularSearch()`, `getVip()` |
| Jelajah | `getDramaList(pageNo?, pageSize?)`, `getCategories(pageNo?, pageSize?)`, `getBooksByCategory(typeTwoId?, pageNo?, pageSize?)`, `getDubIndo(classify?, page?, pageSize?)` |
| Detail | `getDramaDetail(bookId)`, `getDramaDetailV2(bookId)`, `getRelatedDramas(bookId)` |
| Bab | `getChapters(bookId)`, `getEpisodeDetails(bookId, episodeIndex)`, `getStreamUrl(bookId, episode)`, `batchDownload(bookId)` |
| Cari | `searchDramaIndex()`, `searchDrama(keyword, pageNo?, pageSize?)`, `suggestSearch(keyword)`, `advancedSearch(keyword?, filters?)` |
| Auth | `login(credentials?)`, `register(payload?)` |
| Util | `getConfig()`, `clearCache()`, `getCacheStats()` |
