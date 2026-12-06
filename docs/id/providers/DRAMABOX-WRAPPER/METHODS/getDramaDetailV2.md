# DramaboxWrapper.getDramaDetailV2()
Returns drama detail via webfic v2.
## Signature
```js
api.getDramaDetailV2(bookId)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `bookId` | string|number | — | Drama id. Required. |

## Usage
```js
const d = await api.getDramaDetailV2("41000109100");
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
    "recommends": []
  }
}
```
## Errors

- VALIDATION_ERROR
- NOT_FOUND
- UPSTREAM_ERROR

