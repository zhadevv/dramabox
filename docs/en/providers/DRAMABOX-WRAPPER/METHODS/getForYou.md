# DramaboxWrapper.getForYou()
Returns personalized recommendations.
## Signature
```js
api.getForYou(pageNo = 1)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `pageNo` | number | 1 | Page number. |

## Usage
```js
const fy = await api.getForYou(1);
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "items": [],
    "pagination": {
      "currentPage": 1
    }
  }
}
```
## Errors

- UPSTREAM_ERROR

