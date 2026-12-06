# DramaboxWrapper.getDubIndo()
Returns Indonesian dubbed dramas.
## Signature
```js
api.getDubIndo(classify = "1", page = 1, pageSize = 15)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `classify` | string | "1" | Classification value. |
| `page` | number | 1 | Page number. |
| `pageSize` | number | 15 | Items per page. |

## Usage
```js
const dub = await api.getDubIndo();
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "items": [],
    "pagination": {
      "currentPage": 1,
      "hasNext": false
    }
  }
}
```
## Errors

- UPSTREAM_ERROR

