# MeloloWrapper — Method

| Method | Parameter | Deskripsi |
| --- | --- | --- |
| `langList()` | | Bahasa yang didukung |
| `ping()` | | Proba kelayakan via get_config |
| `categories()` | | Daftar kategori |
| `search(query, options?)` | query, { offset, limit } | Cari buku/drama |
| `suggest(keyword)` | keyword | Saran pencarian |
| `bookDetail(bookId)` | bookId | Detail buku |
| `directory(bookId)` | bookId | Direktori/bab buku |
| `videoDetail(seriesId, contentType?)` | seriesId, contentType | Detail video seri |
| `multiVideoDetail(seriesIds, contentType?)` | seriesIds, contentType | Detail banyak seri |
| `videoModel(videoId, contentType?)` | videoId, contentType | Model video/info putar |

## Bentuk URL video

`videoModel`/`videoDetail` mengembalikan field gaya `SaaSVideoModelData`:
`mainUrl`, `backupUrl`, `expireTime`, `playAuthToken`, `videoWidth`,
`videoHeight`, `isTrialVideo`. Video adalah URL signed biasa — tidak ada
enkripsi Aliyun seperti Dramabox.
