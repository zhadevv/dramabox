# DramaboxScraper — Methods

| Method | Params | Description |
| --- | --- | --- |
| `langList()` | | Supported languages |
| `home(lang?)` | lang | Homepage |
| `genreList(lang?)` | lang | Genre list |
| `genre(genreId?, pageNo?, lang?)` | genreId, pageNo, lang | Books per genre |
| `channel(slug, pageNo?, lang?)` | slug, pageNo, lang | Books per channel |
| `channelList(lang?)` | lang | Valid channels |
| `search(keyword, pageNo?, lang?)` | keyword, pageNo, lang | Search |
| `cast(castId, pageNo?, lang?)` | castId, pageNo, lang | Actor + works |
| `info(bookId, lang?)` | bookId, lang | Detail + chapters |
| `stream(bookId, epNum, lang?)` | bookId, epNum (or chapterId), lang | mp4/m3u8Url |

Detailed docs: [METHODS/](METHODS/)
