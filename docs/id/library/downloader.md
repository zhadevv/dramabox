# Downloader

Downloader berbasis range dengan dukungan lanjut.

```js
import { Downloader } from '@zhadev/dramabox';

const dl = new Downloader({
  url: 'https://example.com/video.mp4',
  dest: './videos/video.mp4',
  chunkSize: 1024 * 1024,
  proxy: 'http://proxy:8080'
});

await dl.download({
  onProgress: ({ received, total }) => {
    console.log(`${Math.round((received / total) * 100)}%`);
  }
});
```

## Perilaku

- Probe HEAD untuk `content-length` dan dukungan range.
- Unduh dalam potongan `chunkSize` byte.
- Menambah ke `<dest>.part`; proses berikutnya lanjut dari ukuran yang ada.
- Saat selesai, `rename` `.part` menjadi `dest`.
- `Downloader.read(dest)` mengalirkan file jadi.
