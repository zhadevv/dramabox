# DramaboxWrapper — Method

## Sesi

| Method | Parameter | Deskripsi |
| --- | --- | --- |
| `getToken()` | | Mengembalikan token cache/segar + identitas perangkat |
| `ping()` | | Memvalidasi pembuatan token dan mengembalikan info perangkat |

## Feed

| Method | Parameter | Deskripsi |
| --- | --- | --- |
| `getLatest(pageNo?)` | pageNo | Drama terbaru |
| `getTrending()` | | Trending (channel 175) |
| `getHomepage()` | | Gabungan latest + trending + recommended |
| `getForYou(pageNo?)` | pageNo | Rekomendasi personal |
| `getRecommendedBooks()` | | Buku yang direkomendasikan |
| `getRandomDrama()` | | Drama acak |
| `getComingSoon()` | | Segera tayang |
| `getPopularSearch()` | | Ranking pencarian populer |
| `getVip()` | | Drama VIP |

## Jelajah

| Method | Parameter | Deskripsi |
| --- | --- | --- |
| `getDramaList(pageNo?, pageSize?)` | pageNo, pageSize | Daftar umum |
| `getCategories(pageNo?, pageSize?)` | pageNo, pageSize | Kategori |
| `getBooksByCategory(typeTwoId?, pageNo?, pageSize?)` | typeTwoId, pageNo, pageSize | Buku per kategori |
| `getDubIndo(classify?, page?, pageSize?)` | classify, page, pageSize | Dub Indonesia |

## Detail

| Method | Parameter | Deskripsi |
| --- | --- | --- |
| `getDramaDetail(bookId)` | bookId | Detail v1 + rekomendasi |
| `getDramaDetailV2(bookId)` | bookId | Detail v2 |
| `getRelatedDramas(bookId)` | bookId | Drama terkait |

## Bab

| Method | Parameter | Deskripsi |
| --- | --- | --- |
| `getChapters(bookId)` | bookId | Daftar episode |
| `getEpisodeDetails(bookId, episodeIndex)` | bookId, episodeIndex | Detail episode + prev/next |
| `getStreamUrl(bookId, episode)` | bookId, episode | URL video |
| `batchDownload(bookId)` | bookId | Semua episode dalam satu panggilan |

## Cari

| Method | Parameter | Deskripsi |
| --- | --- | --- |
| `searchDramaIndex()` | | Indeks pencarian panas |
| `searchDrama(keyword, pageNo?, pageSize?)` | keyword, pageNo, pageSize | Pencarian |
| `suggestSearch(keyword)` | keyword | Saran |
| `advancedSearch(keyword?, filters?)` | keyword, filters | Pencarian lanjutan |

## Dekripsi video

| Method | Parameter | Deskripsi |
| --- | --- | --- |
| `decryptUrlVideo(url, options?)` | url, options.outFile | Dekripsi video terenkripsi Aliyun |

`options.outFile` menulis byte terdekripsi ke file; jika tidak,
`data.buffer` berisi `Buffer` terdekripsi.

## Auth

| Method | Parameter | Deskripsi |
| --- | --- | --- |
| `login(credentials?)` | credentials | Percobaan login webfic |
| `register(payload?)` | payload | Percobaan register webfic |

## Util

| Method | Deskripsi |
| --- | --- |
| `getConfig()` | Konfigurasi saat ini |
| `clearCache()` | Membersihkan cache |
| `getCacheStats()` | Statistik cache |
