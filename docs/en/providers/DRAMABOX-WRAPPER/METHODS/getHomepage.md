# DramaboxWrapper.getHomepage()
Returns combined homepage: latest + trending + recommended.
## Signature
```js
api.getHomepage()
```
## Usage
```js
const home = await api.getHomepage();
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "latest": {
      "results": []
    },
    "trending": {
      "results": []
    },
    "recommended": []
  }
}
```
## Errors

- UPSTREAM_ERROR

