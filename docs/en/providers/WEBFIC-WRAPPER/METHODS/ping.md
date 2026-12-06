# WebficWrapper.ping()
Checks service liveness.
## Signature
```js
ww.ping()
```
## Usage
```js
const p = await ww.ping();
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "webfic": "ok",
    "categories": 38
  }
}
```
## Errors

- UPSTREAM_ERROR

