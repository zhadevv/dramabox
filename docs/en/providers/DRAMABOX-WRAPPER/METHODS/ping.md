# DramaboxWrapper.ping()
Validates token generation by bootstrapping a token and returning device info.
## Signature
```js
api.ping()
```
## Usage
```js
const p = await api.ping();
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "token": "ZXlKM...",
    "deviceId": "...",
    "expiry": 1796207061592,
    "source": "zhadevv"
  }
}
```
## Errors

- UPSTREAM_ERROR

