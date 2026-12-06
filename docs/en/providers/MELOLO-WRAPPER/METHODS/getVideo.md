# MeloloWrapper.getVideo()

Returns play information for a single video (episode) id. Alias of
`videoModel`.

## Signature

```js
melolo.getVideo(videoId, contentType = 0)
```

## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `videoId` | string\|number | — | Video id. Required. |
| `contentType` | number | 0 | Content type. |

## Usage

```js
const video = await melolo.getVideo('702116226');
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

## Notes

- Each episode has its own `vid`; pass that id here.
- `mainUrl` is a plain signed URL (no Aliyun encryption).

## Errors

- VALIDATION_ERROR
- UPSTREAM_ERROR
