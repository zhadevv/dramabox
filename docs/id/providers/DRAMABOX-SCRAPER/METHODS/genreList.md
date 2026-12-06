# DramaboxScraper.genreList()
Returns genre list.
## Signature
```js
web.genreList(lang)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `lang` | string | this.language | Language code. |

## Usage
```js
const g = await web.genreList("in");
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": [
    {
      "id": 0,
      "name": "all",
      "replaceName": "all"
    }
  ]
}
```
## Errors

- UPSTREAM_ERROR

