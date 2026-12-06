# DramaboxWrapper.getDramaList()
Returns a paginated drama list.
## Signature
```js
api.getDramaList(pageNo = 1, pageSize = 10)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `pageNo` | number | 1 | Page number. |
| `pageSize` | number | 10 | Items per page. |

## Usage
```js
const list = await api.getDramaList(1, 20);
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "isMore": true,
    "book": []
  }
}
```
## Errors

- UPSTREAM_ERROR

