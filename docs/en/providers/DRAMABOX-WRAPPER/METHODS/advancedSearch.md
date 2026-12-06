# DramaboxWrapper.advancedSearch()
Advanced search with filters.
## Signature
```js
api.advancedSearch(keyword, filters = {})
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `keyword` | string | undefined | Keyword; if empty uses classify. |
| `filters` | object | {} | pageNo, pageSize, type, etc. |

## Usage
```js
const r = await api.advancedSearch("cinta", { pageNo: 1, pageSize: 10 });
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "isMore": false,
    "page": 1,
    "pageSize": 10,
    "total": 0,
    "filters": {},
    "results": []
  }
}
```
## Errors

- UPSTREAM_ERROR

