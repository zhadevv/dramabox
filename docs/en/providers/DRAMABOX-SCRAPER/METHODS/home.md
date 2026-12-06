# DramaboxScraper.home()
Returns homepage data (bigList + smallData).
## Signature
```js
web.home(lang)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `lang` | string | this.language | Language code. |

## Usage
```js
const home = await web.home("in");
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "bigList": [],
    "smallData": []
  }
}
```
## Errors

- UPSTREAM_ERROR

