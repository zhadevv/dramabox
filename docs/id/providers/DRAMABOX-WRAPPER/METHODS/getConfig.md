# DramaboxWrapper.getConfig()
Returns current configuration.
## Signature
```js
api.getConfig()
```
## Usage
```js
const cfg = await api.getConfig();
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {
    "language": "in",
    "timeout": 20000,
    "proxy": "",
    "version": "521"
  }
}
```
