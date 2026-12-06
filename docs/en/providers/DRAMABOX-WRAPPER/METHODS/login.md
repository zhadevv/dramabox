# DramaboxWrapper.login()
Attempts Webfic login.
## Signature
```js
api.login(credentials = {})
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `credentials` | object | {} | Login payload. |

## Usage
```js
const r = await api.login({ email: "u@e.com", password: "x" });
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

