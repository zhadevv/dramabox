# DramaboxWrapper.getRelatedDramas()
Returns related dramas.
## Signature
```js
api.getRelatedDramas(bookId)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `bookId` | string|number | — | Drama id. Required. |

## Usage
```js
const r = await api.getRelatedDramas("41000109100");
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "bookId": "41000109100",
    "total": 6,
    "results": []
  }
}
```
## Errors

- VALIDATION_ERROR
- UPSTREAM_ERROR

