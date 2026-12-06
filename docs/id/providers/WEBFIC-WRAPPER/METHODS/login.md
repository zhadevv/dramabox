# WebficWrapper.login()
Attempts login.
## Signature
```js
ww.login(credentials = {})
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `credentials` | object | {} | Credentials. |

## Usage
```js
const r = await ww.login({});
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

