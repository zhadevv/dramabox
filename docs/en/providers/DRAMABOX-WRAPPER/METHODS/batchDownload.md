# DramaboxWrapper.batchDownload()
Fetches all episodes for a drama, with optional preferred quality.
## Signature
```js
api.batchDownload(bookId, options)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `bookId` | string\|number | — | Drama id. Required. |
| `options.quality` | number\|string | undefined | Preferred quality (e.g. 720, 1080). |

## Usage
```js
const b = await api.batchDownload("41000109100");
const full = await api.batchDownload("41000109100", { quality: 1080 });
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "bookId": "41000109100",
    "totalEpisodes": 104,
    "episodes": [
      {
        "chapterId": "584224629",
        "chapterIndex": 1,
        "chapterName": "E1",
        "videoPath": "https://...",
        "quality": 1080
      }
    ]
  }
}
```
## Errors

- VALIDATION_ERROR
- UPSTREAM_ERROR
