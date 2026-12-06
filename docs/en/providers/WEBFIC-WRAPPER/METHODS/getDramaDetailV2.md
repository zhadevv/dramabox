# WebficWrapper.getDramaDetailV2()
Returns detail v2.
## Signature
```js
ww.getDramaDetailV2(bookId)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `bookId` | string | — | Book id. Required. |

## Usage
```js
const d = await ww.getDramaDetailV2("21000206426");
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "book": {}
  }
}
```
## Errors

- VALIDATION_ERROR
- NOT_FOUND
- UPSTREAM_ERROR

