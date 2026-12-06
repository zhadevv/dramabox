# DramaboxScraper.channelList()
Returns valid channels.
## Signature
```js
web.channelList(lang)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `lang` | string | this.language | Language code. |

## Usage
```js
const ch = await web.channelList("in");
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": [
    {
      "slug": "must-sees",
      "name": "必看好剧",
      "pages": 2
    }
  ]
}
```
## Errors

- UPSTREAM_ERROR

