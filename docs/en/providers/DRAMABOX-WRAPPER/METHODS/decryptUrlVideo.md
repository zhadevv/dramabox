# DramaboxWrapper.decryptUrlVideo()
Decrypts an Aliyun encrypted video URL (Dramabox).
## Signature
```js
api.decryptUrlVideo(url, options = {})
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `url` | string | — | Encrypted .encrypt.mp4 URL. Required. |
| `options.outFile` | string | undefined | Write decrypted bytes to disk. |

## Usage
```js
const v = await api.decryptUrlVideo("https://hwztakavideo.dramaboxdb.com/.../x.encrypt.mp4?etavirp_nuyila=1");
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "url": "https://...",
    "encrypted": true,
    "key": "hex",
    "bytes": 17077781,
    "tracks": {
      "video": 10,
      "audio": 1
    }
  }
}
```
## Errors

- VALIDATION_ERROR
- NOT_ENCRYPTED
- UPSTREAM_ERROR

