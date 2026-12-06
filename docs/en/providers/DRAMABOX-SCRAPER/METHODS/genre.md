# DramaboxScraper.genre()
Returns books per genre.
## Signature
```js
web.genre(genreId = 0, pageNo = 1, lang)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `genreId` | number | 0 | Genre id. |
| `pageNo` | number | 1 | Page number. |
| `lang` | string | this.language | Language code. |

## Usage
```js
const r = await web.genre(0, 1, "in");
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "typeTwoId": 0,
    "typeTwoName": "all",
    "page": 1,
    "pages": 161,
    "results": []
  }
}
```
## Errors

- UPSTREAM_ERROR

