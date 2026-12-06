# MeloloWrapper.suggest()
Returns search suggestions.
## Signature
```js
melolo.suggest(keyword)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `keyword` | string | — | Keyword. Required. |

## Usage
```js
const s = await melolo.suggest("love");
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

