# DramaboxWrapper.searchDrama()
Searches dramas.
## Signature
```js
api.searchDrama(keyword, pageNo = 1, pageSize = 20)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `keyword` | string | — | Search keyword. Required. |
| `pageNo` | number | 1 | Page number. |
| `pageSize` | number | 20 | Items per page. |

## Usage
```js
const r = await api.searchDrama("cinta");
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "isMore": false,
    "book": []
  }
}
```
## Errors

- VALIDATION_ERROR
- UPSTREAM_ERROR

