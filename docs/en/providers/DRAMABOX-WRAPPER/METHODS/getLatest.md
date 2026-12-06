# DramaboxWrapper.getLatest()
Returns the latest dramas from the theater endpoint.
## Signature
```js
api.getLatest(pageNo = 1)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `pageNo` | number | 1 | Page number. |

## Usage
```js
const latest = await api.getLatest(1);
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "page": 1,
    "total": 25,
    "results": [
      {
        "bookId": "41000122939",
        "bookName": "Istriku Tiga",
        "cover": "https://...",
        "chapterCount": 120,
        "playCount": 1250000
      }
    ]
  }
}
```
## Errors

- UPSTREAM_ERROR

