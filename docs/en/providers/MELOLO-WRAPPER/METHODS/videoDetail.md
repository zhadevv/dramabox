# MeloloWrapper.videoDetail()
Returns series video detail.
## Signature
```js
melolo.videoDetail(seriesId, contentType = 0)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `seriesId` | string|number | — | Series id. Required. |
| `contentType` | number | 0 | Content type. |

## Usage
```js
const v = await melolo.videoDetail("7498275267933113345");
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "seriesId": "7498275267933113345",
    "episodes": []
  }
}
```
## Errors

- VALIDATION_ERROR
- UPSTREAM_ERROR

