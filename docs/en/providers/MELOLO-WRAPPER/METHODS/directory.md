# MeloloWrapper.directory()
Returns book directory/chapters.
## Signature
```js
melolo.directory(bookId)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `bookId` | string|number | — | Book id. Required. |

## Usage
```js
const d = await melolo.directory("123");
```
## Response
```json
{
  "success": true,
  "status": 200,
  "data": {}
}
```
## Errors

- VALIDATION_ERROR
- UPSTREAM_ERROR

