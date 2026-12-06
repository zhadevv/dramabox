# WebficScraper.chapterList()
Returns chapters.
## Signature
```js
wf.chapterList(bookId, pageNo = 1, lang)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `bookId` | string|number | — | Book id. Required. |
| `pageNo` | number | 1 | Page number. |
| `lang` | string | this.language | Language code. |

## Usage
```js
const c = await wf.chapterList(21000205228, 1, "in");
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "bookId": "21000205228",
    "firstChapterId": "939513",
    "page": 1,
    "totalPage": 2,
    "chapters": []
  }
}
```
## Errors

- VALIDATION_ERROR
- UPSTREAM_ERROR

