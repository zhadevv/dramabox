# WebficWrapper.getCategories()
Returns categories.
## Signature
```js
ww.getCategories(pageNo = 1, pageSize = 30)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `pageNo` | number | 1 | Page number. |
| `pageSize` | number | 30 | Items per page. |

## Usage
```js
const c = await ww.getCategories();
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": [
    {
      "typeTwoId": 449,
      "typeTwoName": "Cinta Pahit"
    }
  ]
}
```
## Errors

- UPSTREAM_ERROR

