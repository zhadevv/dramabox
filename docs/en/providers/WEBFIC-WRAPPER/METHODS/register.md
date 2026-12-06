# WebficWrapper.register()
Attempts register.
## Signature
```js
ww.register(payload = {})
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `payload` | object | {} | Payload. |

## Usage
```js
const r = await ww.register({});
```
## Response
```json
{
  "success": false,
  "status": 200,
  "data": null,
  "error": {
    "code": "AUTH_ERROR",
    "message": "接口鉴权不合法"
  }
}
```
## Errors

- UPSTREAM_ERROR

