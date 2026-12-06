# DramaboxWrapper.register()
Attempts Webfic register.
## Signature
```js
api.register(payload = {})
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `payload` | object | {} | Register payload. |

## Usage
```js
const r = await api.register({ language: "in" });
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

