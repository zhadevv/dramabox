# DramaboxScraper.info()
Returns drama detail with chapters.
## Signature
```js
web.info(bookId, lang)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `bookId` | string|number | — | Drama id. Required. |
| `lang` | string | this.language | Language code. |

## Usage
```js
const d = await web.info(41000109100, "in");
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "info": {
      "bookId": "41000109100"
    },
    "chapters": [],
    "recommends": [],
    "sourceBookId": "41000109100"
  }
}
```
## Errors

- VALIDATION_ERROR
- NOT_FOUND
- UPSTREAM_ERROR

