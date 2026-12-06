# DramaboxWrapper.suggestSearch()
Returns search suggestions.
## Signature
```js
api.suggestSearch(keyword)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `keyword` | string | — | Search keyword. Required. |

## Usage
```js
const s = await api.suggestSearch("cinta");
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

