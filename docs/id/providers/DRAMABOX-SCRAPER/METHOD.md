# DramaboxScraper — Method

| Method | Parameter | Deskripsi |
| --- | --- | --- |
| `langList()` | | Bahasa yang didukung |
| `home(lang?)` | lang | Beranda |
| `genreList(lang?)` | lang | Daftar genre |
| `genre(genreId?, pageNo?, lang?)` | genreId, pageNo, lang | Buku per genre |
| `channel(slug, pageNo?, lang?)` | slug, pageNo, lang | Buku per channel |
| `channelList(lang?)` | lang | Channel valid |
| `search(keyword, pageNo?, lang?)` | keyword, pageNo, lang | Pencarian |
| `cast(castId, pageNo?, lang?)` | castId, pageNo, lang | Aktor + karya |
| `info(bookId, lang?)` | bookId, lang | Detail + bab |
| `stream(bookId, epNum, lang?)` | bookId, epNum (atau chapterId), lang | mp4/m3u8Url |

Dokumentasi detail: [METHODS/](METHODS/)
