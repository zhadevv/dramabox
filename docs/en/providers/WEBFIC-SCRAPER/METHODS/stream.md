# WebficScraper.stream()
Returns chapter content.
## Signature
```js
wf.stream(bookId, chapterNum, lang)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `bookId` | string|number | — | Book id. Required. |
| `chapterNum` | number|string | — | Chapter index or chapter id. Required. |
| `lang` | string | this.language | Language code. |

## Usage
```js
const s = await wf.stream(21000205228, 10, "in");
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "chapter": {
      "id": 939523,
      "name": "Chapter 11",
      "content": "..."
    },
    "book": {}
  }
}
```
## Errors

- VALIDATION_ERROR
- NOT_FOUND
- UPSTREAM_ERROR

