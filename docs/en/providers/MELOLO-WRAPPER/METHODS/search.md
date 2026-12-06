# MeloloWrapper.search()
Searches Melolo.
## Signature
```js
melolo.search(query, { offset = 0, limit = 20 })
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `query` | string | — | Search query. Required. |
| `options.offset` | number | 0 | Offset. |
| `options.limit` | number | 20 | Limit. |

## Usage
```js
const r = await melolo.search("love");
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

- VALIDATION_ERROR
- UPSTREAM_ERROR

