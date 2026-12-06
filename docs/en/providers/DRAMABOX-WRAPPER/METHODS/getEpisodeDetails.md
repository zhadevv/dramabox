# DramaboxWrapper.getEpisodeDetails()
Returns episode detail plus prev/next pointers.
## Signature
```js
api.getEpisodeDetails(bookId, episodeIndex)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `bookId` | string|number | — | Drama id. Required. |
| `episodeIndex` | number | — | Episode index. Required. |

## Usage
```js
const ep = await api.getEpisodeDetails("41000109100", 1);
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "bookId": "41000109100",
    "episode": {
      "index": 1
    },
    "nextEpisode": null,
    "prevEpisode": null
  }
}
```
## Errors

- VALIDATION_ERROR
- NOT_FOUND
- UPSTREAM_ERROR

