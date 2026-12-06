# 7. Downloader

Downloader berbasis range dengan dukungan lanjut.

```js
import { Downloader } from '@zhadev/dramabox';
const dl = new Downloader({ url: 'https://example.com/v.mp4', dest: './v.mp4', chunkSize: 1048576 });
await dl.download({ onProgress: ({ received, total }) => console.log(received, total) });
```

Perilaku:

- Probe HEAD untuk panjang dan dukungan range.
- Unduh dalam potongan `chunkSize` byte.
- Menambah ke `<dest>.part`; lanjut otomatis.
- Ganti nama menjadi `dest` saat selesai.

Lihat `shared/DOWNLOADER.md`.
