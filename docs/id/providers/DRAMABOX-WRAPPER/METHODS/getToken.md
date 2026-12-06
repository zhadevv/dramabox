# DramaboxWrapper.getToken()
Returns the cached or freshly generated upstream token plus device identity.
## Signature
```js
api.getToken()
```
## Usage
```js
const token = await api.getToken();
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "token": "Bearer...",
    "expiry": 1796207061592,
    "deviceId": "...",
    "androidId": "...",
    "source": "manual"
  }
}
```
## Errors

- UPSTREAM_ERROR — all hosts and fallback failed

