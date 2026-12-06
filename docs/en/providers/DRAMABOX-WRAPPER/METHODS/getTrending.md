# DramaboxWrapper.getTrending()
Returns trending dramas (channel 175).
## Signature
```js
api.getTrending()
```
## Usage
```js
const t = await api.getTrending();
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "total": 20,
    "results": []
  }
}
```
## Errors

- UPSTREAM_ERROR

