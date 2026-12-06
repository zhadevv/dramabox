# MeloloWrapper.ping()
Checks liveness via get_config.
## Signature
```js
melolo.ping()
```
## Usage
```js
const p = await melolo.ping();
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "ok": true,
    "config": {}
  }
}
```
## Errors

- UPSTREAM_ERROR

