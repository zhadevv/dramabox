# WebficScraper.search()
Searches webfic.
## Signature
```js
wf.search(keyword, pageNo = 1, lang)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `keyword` | string | — | Keyword. Required. |
| `pageNo` | number | 1 | Page number. |
| `lang` | string | this.language | Language code. |

## Usage
```js
const r = await wf.search("istriku", 1, "in");
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "page": 1,
    "pages": 1,
    "total": 19,
    "books": []
  }
}
```
## Errors

- VALIDATION_ERROR
- UPSTREAM_ERROR

