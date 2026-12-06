# DramaboxScraper.stream()
Returns chapter video URLs.
## Signature
```js
web.stream(bookId, epNum, lang)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `bookId` | string|number | — | Drama id. Required. |
| `epNum` | number|string | — | Episode index or chapter id. Required. |
| `lang` | string | this.language | Language code. |

## Usage
```js
const s = await web.stream(41000109100, 1, "in");
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "chapter": {
      "id": "584224629",
      "index": 1
    },
    "mp4": "https://...",
    "m3u8Url": "https://..."
  }
}
```
## Errors

- VALIDATION_ERROR
- NOT_FOUND
- UPSTREAM_ERROR

