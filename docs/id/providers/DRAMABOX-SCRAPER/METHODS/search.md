# DramaboxScraper.search()
Searches the website.
## Signature
```js
web.search(keyword, pageNo = 1, lang)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `keyword` | string | — | Keyword. Required. |
| `pageNo` | number | 1 | Page number. |
| `lang` | string | this.language | Language code. |

## Usage
```js
const r = await web.search("cinta", 1, "in");
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "page": 1,
    "totalPage": 25,
    "totalNum": 500,
    "books": [],
    "actors": [],
    "similar": []
  }
}
```
## Errors

- VALIDATION_ERROR
- UPSTREAM_ERROR

