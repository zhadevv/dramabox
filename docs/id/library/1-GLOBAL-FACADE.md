# 1. Fasade Global — `Dramabox`

Kelas `Dramabox` menggabungkan semua provider.

```js
import Dramabox from '@zhadev/dramabox';

const box = new Dramabox({ language: 'in', proxy: 'socks5://user:pass@127.0.0.1:1080' });
```

## Properti

| Properti | Tipe | Deskripsi |
| --- | --- | --- |
| `scraper` | `DramaboxScraper` | scraper web dramaboxdb.com |
| `wrapper` | `DramaboxWrapper` | wrapper API mobile |
| `webficScraper` | `WebficScraper` | scraper web webfic.com |
| `webficWrapper` | `WebficWrapper` | wrapper API JSON webfic |
| `config` | object | config global mutable |

## Method

| Method | Deskripsi |
| --- | --- |
| `getConfig()` | Mengembalikan snapshot config |
| `updateConfig(patch)` | Menggabungkan patch ke config global |
