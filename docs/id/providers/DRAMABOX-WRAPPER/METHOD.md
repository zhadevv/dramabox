# DramaboxWrapper — Method

## Sesi

| Method | Parameter | Deskripsi |
| --- | --- | --- |
| `getToken()` | | Token + identitas perangkat |
| `ping()` | | Validasi pembuatan token |

## Feed

| Method | Parameter | Deskripsi |
| --- | --- | --- |
| `getLatest(pageNo?)` | pageNo | Terbaru |
| `getTrending()` | | Trending |
| `getHomepage()` | | Beranda gabungan |
| `getForYou(pageNo?)` | pageNo | Personal |
| `getRecommendedBooks()` | | Direkomendasikan |
| `getRandomDrama()` | | Acak |
| `getComingSoon()` | | Segera tayang |
| `getPopularSearch()` | | Pencarian populer |
| `getVip()` | | VIP |

## Jelajah

| Method | Parameter | Deskripsi |
| --- | --- | --- |
| `getDramaList(pageNo?, pageSize?)` | pageNo, pageSize | Daftar |
| `getCategories(pageNo?, pageSize?)` | pageNo, pageSize | Kategori |
| `getBooksByCategory(typeTwoId?, pageNo?, pageSize?)` | typeTwoId, pageNo, pageSize | Per kategori |
| `getDubIndo(classify?, page?, pageSize?)` | classify, page, pageSize | Dub Indonesia |

## Detail

| Method | Parameter | Deskripsi |
| --- | --- | --- |
| `getDramaDetail(bookId)` | bookId | Detail v1 |
| `getDramaDetailV2(bookId)` | bookId | Detail v2 |
| `getRelatedDramas(bookId)` | bookId | Terkait |

## Bab

| Method | Parameter | Deskripsi |
| --- | --- | --- |
| `getChapters(bookId)` | bookId | Episode |
| `getEpisodeDetails(bookId, episodeIndex)` | bookId, episodeIndex (atau chapterId) | Episode + prev/next |
| `getStreamUrl(bookId, episode)` | bookId, episode (atau chapterId), quality opsional | URL video |
| `batchDownload(bookId)` | bookId, options { quality } | Semua episode |

## Cari

| Method | Parameter | Deskripsi |
| --- | --- | --- |
| `searchDramaIndex()` | | Indeks panas |
| `searchDrama(keyword, pageNo?, pageSize?)` | keyword, pageNo, pageSize | Pencarian |
| `suggestSearch(keyword)` | keyword | Saran |
| `advancedSearch(keyword?, filters?)` | keyword, filters | Lanjutan |

## Dekripsi video

| Method | Parameter | Deskripsi |
| --- | --- | --- |
| `decryptUrlVideo(url, options?)` | url, options.outFile | Dekripsi Aliyun |

## Auth

| Method | Parameter | Deskripsi |
| --- | --- | --- |
| `login(credentials?)` | credentials | Percobaan login webfic |
| `register(payload?)` | payload | Percobaan register webfic |

## Util

| Method | Deskripsi |
| --- | --- |
| `getConfig()` | Config |
| `clearCache()` | Bersihkan cache |
| `getCacheStats()` | Statistik cache |

Dokumentasi detail: [METHODS/](METHODS/)
