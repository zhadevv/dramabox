# Downloader

Range-based downloader with resume support.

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

## Behavior

- Probes with HEAD for `content-length` and range support.
- Downloads in `chunkSize` byte ranges.
- Appends to `<dest>.part`; a later run resumes from the existing size.
- On completion, renames `.part` to `dest`.
- `Downloader.read(dest)` streams the finished file.
