# MeloloWrapper.multiVideoDetail()
Returns multiple series details.
## Signature
```js
melolo.multiVideoDetail(seriesIds, contentType = 0)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `seriesIds` | array | — | Array of series ids. Required. |
| `contentType` | number | 0 | Content type. |

## Usage
```js
const v = await melolo.multiVideoDetail(["a", "b"]);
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

