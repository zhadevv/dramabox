# DramaboxScraper.cast()
Returns actor profile and works.
## Signature
```js
web.cast(castId, pageNo = 1, lang)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `castId` | number|string | — | Actor id. Required. |
| `pageNo` | number | 1 | Page number. |
| `lang` | string | this.language | Language code. |

## Usage
```js
const a = await web.cast(20835, 1, "in");
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "performer": {
      "id": 20835,
      "name": "Ainan Jiao"
    },
    "page": 1,
    "pages": 1,
    "books": []
  }
}
```
## Errors

- VALIDATION_ERROR
- UPSTREAM_ERROR

