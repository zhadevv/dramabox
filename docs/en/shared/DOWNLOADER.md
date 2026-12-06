# Downloader (shared)

`Downloader` downloads a URL into a file using HTTP range requests, with
resume support.

## Constructor

```js
new Downloader({ url, dest, chunkSize, proxy, timeout });
```

| Option | Default | Description |
| --- | --- | --- |
| `url` | — | Source URL (required) |
| `dest` | — | Destination path (required) |
| `chunkSize` | `1048576` | Bytes per range |
| `proxy` | config.proxy | Proxy URL |
| `timeout` | config.timeout | Timeout ms |

## Methods

| Method | Description |
| --- | --- |
| `probe()` | HEAD probe: length + range support |
| `resumeOffset()` | Existing `.part` size |
| `download({ onProgress, signal })` | Run download |
| `cleanup()` | Remove `.part` |

## Progress

```js
await dl.download({
  onProgress: ({ received, total }) => console.log(received, total)
});
```

## Resume

After an interruption, a new `Downloader` with the same `dest` resumes from
`<dest>.part`. Completion renames `.part` to `dest`.
