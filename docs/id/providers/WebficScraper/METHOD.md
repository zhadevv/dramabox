# WebficScraper — Method

| Method | Parameter | Deskripsi |
| --- | --- | --- |
| `langList()` | | Bahasa yang didukung |
| `home(lang?)` | lang | Bagian beranda |
| `channel(lang?)` | lang | Buku populer |
| `genreList(lang?)` | lang | Daftar genre |
| `genre(genreId?, pageNo?, lang?)` | genreId, pageNo, lang | Buku per genre |
| `search(keyword, pageNo?, lang?)` | keyword, pageNo, lang | Pencarian |
| `info(bookId, lang?)` | bookId, lang | Detail + rekomendasi |
| `chapterList(bookId, pageNo?, lang?)` | bookId, pageNo, lang | Bab |
| `stream(bookId, chapterNum, lang?)` | bookId, chapterNum, lang | Isi bab |
