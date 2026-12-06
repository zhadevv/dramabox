# WebficScraper.genre()
Returns books per genre.
## Signature
```js
wf.genre(genreId = 0, pageNo = 1, lang)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `genreId` | number | 0 | Genre id. |
| `pageNo` | number | 1 | Page number. |
| `lang` | string | this.language | Language code. |

## Usage
```js
const r = await wf.genre(99, 1, "in");
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "typeTwoId": 99,
    "typeTwoName": "Urban-Realistis",
    "page": 1,
    "pages": 1,
    "results": []
  }
}
```
## Errors

- UPSTREAM_ERROR

