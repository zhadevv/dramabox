# DramaboxWrapper.getChapters()
Returns the episode list for a drama, including per-chapter qualities.
## Signature
```js
api.getChapters(bookId)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `bookId` | string\|number | — | Drama id. Required. |

## Usage
```js
const ch = await api.getChapters("41000109100");
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "bookId": "41000109100",
    "totalChapters": 104,
    "chapters": [
      {
        "chapterId": "584224629",
        "chapterIndex": 1,
        "chapterName": "E1",
        "videoPath": "https://...",
        "quality": 1080,
        "qualities": [
          { "quality": 720, "videoPath": "https://...", "isDefault": false },
          { "quality": 1080, "videoPath": "https://...", "isDefault": true }
        ]
      }
    ]
  }
}
```
## Errors

- VALIDATION_ERROR
- UPSTREAM_ERROR
