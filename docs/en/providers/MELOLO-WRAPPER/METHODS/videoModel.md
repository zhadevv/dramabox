# MeloloWrapper.videoModel()
Returns video model/play info.
## Signature
```js
melolo.videoModel(videoId, contentType = 0)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `videoId` | string|number | — | Video id. Required. |
| `contentType` | number | 0 | Content type. |

## Usage
```js
const v = await melolo.videoModel("abc");
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "mainUrl": "https://...",
    "backupUrl": "https://...",
    "expireTime": 0,
    "playAuthToken": "",
    "videoWidth": 720,
    "videoHeight": 1280,
    "isTrialVideo": false
  }
}
```
## Errors

- VALIDATION_ERROR
- UPSTREAM_ERROR

