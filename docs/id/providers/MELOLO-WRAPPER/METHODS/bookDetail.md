# MeloloWrapper.bookDetail()
Returns book detail.
## Signature
```js
melolo.bookDetail(bookId)
```
## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `bookId` | string|number | — | Book id. Required. |

## Usage
```js
const d = await melolo.bookDetail("123");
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

