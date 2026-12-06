# WebficScraper.info()
Returns book detail.
## Signature
```js
wf.info(bookId, lang)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `bookId` | string|number | — | Book id. Required. |
| `lang` | string | this.language | Language code. |

## Usage
```js
const d = await wf.info(21000206426, "in");
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "info": {
      "bookId": "21000206426"
    },
    "firstChapterId": "5011923",
    "recommends": [],
    "languages": []
  }
}
```
## Errors

- VALIDATION_ERROR
- UPSTREAM_ERROR

