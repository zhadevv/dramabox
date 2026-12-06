# WebficScraper.home()
Returns homepage sections.
## Signature
```js
wf.home(lang)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `lang` | string | this.language | Language code. |

## Usage
```js
const h = await wf.home("in");
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "sections": []
  }
}
```
## Errors

- UPSTREAM_ERROR

