# WebficScraper.channel()
Returns popular books.
## Signature
```js
wf.channel(lang)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `lang` | string | this.language | Language code. |

## Usage
```js
const c = await wf.channel("in");
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "position": "popular",
    "page": 1,
    "pages": 1,
    "books": []
  }
}
```
## Errors

- UPSTREAM_ERROR

