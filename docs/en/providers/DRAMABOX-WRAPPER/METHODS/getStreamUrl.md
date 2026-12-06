# DramaboxWrapper.getStreamUrl()
Returns the stream URL for an episode. Accepts an episode index or a
chapterId, and an optional preferred quality.
## Signature
```js
api.getStreamUrl(bookId, episode, quality)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `bookId` | string\|number | — | Drama id. Required. |
| `episode` | number\|string | — | Episode index or chapterId. Required. |
| `quality` | number\|string | undefined | Preferred quality (e.g. 720, 1080). |

## Usage
```js
const s = await api.getStreamUrl("41000109100", 1);
const hd = await api.getStreamUrl("41000109100", 1, 1080);
const byId = await api.getStreamUrl("41000109100", "584224629");
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "status": "success",
    "apiBy": "dramabox",
    "data": {
      "bookId": "41000109100",
      "allEps": 104,
      "chapter": {
        "id": "584224629",
        "index": 1,
        "video": {
          "mp4": "https://...",
          "m3u8Url": null,
          "qualities": [
            { "quality": 1080, "videoPath": "https://...", "isDefault": true }
          ],
          "selectedQuality": 1080
        }
      }
    }
  }
}
```
## Errors

- VALIDATION_ERROR
- NOT_FOUND
- UPSTREAM_ERROR
