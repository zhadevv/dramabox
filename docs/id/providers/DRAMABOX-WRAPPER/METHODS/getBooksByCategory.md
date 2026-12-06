# DramaboxWrapper.getBooksByCategory()
Returns books by category.
## Signature
```js
api.getBooksByCategory(typeTwoId = 0, pageNo = 1, pageSize = 10)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `typeTwoId` | number | 0 | Category id; 0 = all. |
| `pageNo` | number | 1 | Page number. |
| `pageSize` | number | 10 | Items per page. |

## Usage
```js
const books = await api.getBooksByCategory(449);
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": []
}
```
## Errors

- UPSTREAM_ERROR

