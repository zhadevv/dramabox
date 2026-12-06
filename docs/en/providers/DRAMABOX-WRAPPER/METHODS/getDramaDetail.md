# DramaboxWrapper.getDramaDetail()
Returns drama detail (v1) with recommendations.
## Signature
```js
api.getDramaDetail(bookId)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `bookId` | string|number | — | Drama id. Required. |

## Usage
```js
const d = await api.getDramaDetail("41000109100");
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "detail": {
      "bookId": "41000109100",
      "bookName": "Tempest"
    },
    "recommendations": []
  }
}
```
## Errors

- VALIDATION_ERROR
- NOT_FOUND
- UPSTREAM_ERROR

