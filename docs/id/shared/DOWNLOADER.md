# Downloader (terbagi)

`Downloader` mengunduh URL ke file memakai request range HTTP, dengan
dukungan lanjut.

## Constructor

```js
new Downloader({ url, dest, chunkSize, proxy, timeout });
```

| Opsi | Default | Deskripsi |
| --- | --- | --- |
| `url` | — | URL sumber (wajib) |
| `dest` | — | Path tujuan (wajib) |
| `chunkSize` | `1048576` | Byte per range |
| `proxy` | config.proxy | URL proxy |
| `timeout` | config.timeout | Timeout ms |

## Method

| Method | Deskripsi |
| --- | --- |
| `probe()` | Probe HEAD: panjang + dukungan range |
| `resumeOffset()` | Ukuran `.part` yang ada |
| `download({ onProgress, signal })` | Jalankan unduhan |
| `cleanup()` | Hapus `.part` |

## Progres

```js
await dl.download({
  onProgress: ({ received, total }) => console.log(received, total)
});
```

## Lanjut

Setelah gangguan, `Downloader` baru dengan `dest` yang sama melanjutkan dari
`<dest>.part`. Saat selesai, `.part` diganti nama menjadi `dest`.
