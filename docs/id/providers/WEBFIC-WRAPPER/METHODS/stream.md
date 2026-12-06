# WebficWrapper.stream()

Returns chapter content via the WebficScraper.

## Signature

```js
ww.stream(bookId, chapterId, lang = this.language)
```

## Parameters

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `bookId` | string\|number | — | Book id. Required. |
| `chapterId` | number\|string | — | Chapter index or chapter id. Required. |
| `lang` | string | this.language | Language code. |

## Usage

```js
const content = await ww.stream('21000205228', 10, 'in');
const byId = await ww.stream('21000205228', '939523', 'in');
```

## Response

```json
{
  "success": true,
  "status": 200,
  "data": {
    "chapter": { "id": 939523, "name": "Chapter 11", "content": "...", "unlock": true },
    "book": {}
  }
}
```

## Errors

- VALIDATION_ERROR
- NOT_FOUND
- UPSTREAM_ERROR
