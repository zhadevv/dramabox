# WebficWrapper.request()
Raw endpoint access.
## Signature
```js
ww.request(endpoint, payload = {}, method = "POST")
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `endpoint` | string | — | API path. Required. |
| `payload` | object | {} | Body. |
| `method` | string | "POST" | HTTP method. |

## Usage
```js
const raw = await ww.request("/webfic/book/search/index", { language: "in", compliance: 0 });
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": []
}
```
## Errors

- UPSTREAM_ERROR

