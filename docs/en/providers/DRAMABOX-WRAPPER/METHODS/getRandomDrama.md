# DramaboxWrapper.getRandomDrama()
Returns one random drama or null.
## Signature
```js
api.getRandomDrama()
```
## Usage
```js
const r = await api.getRandomDrama();
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "bookId": "..."
  }
}
```
## Errors

- UPSTREAM_ERROR

