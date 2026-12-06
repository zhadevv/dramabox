# DramaboxScraper.channel()
Returns books per channel.
## Signature
```js
web.channel(slug, pageNo = 1, lang)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `slug` | string | — | Channel slug. Required. |
| `pageNo` | number | 1 | Page number. |
| `lang` | string | this.language | Language code. |

## Usage
```js
const r = await web.channel("must-sees", 1, "in");
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "positionName": "必看好剧",
    "page": 1,
    "pages": 2,
    "items": []
  }
}
```
## Errors

- VALIDATION_ERROR
- UPSTREAM_ERROR

