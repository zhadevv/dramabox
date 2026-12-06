# 1. Global Facade — `Dramabox`

The `Dramabox` class bundles all providers into one object.

## Constructor

```js
import Dramabox from '@zhadev/dramabox';

const box = new Dramabox({
  language: 'in',
  proxy: 'socks5://user:pass@127.0.0.1:1080',
  timeout: 20000
});
```

## Properties

| Property | Type | Description |
| --- | --- | --- |
| `scraper` | `DramaboxScraper` | dramaboxdb.com web scraper |
| `wrapper` | `DramaboxWrapper` | mobile API wrapper |
| `webficScraper` | `WebficScraper` | webfic.com web scraper |
| `webficWrapper` | `WebficWrapper` | webfic JSON API wrapper |
| `config` | object | mutable global config |

## Methods

| Method | Description |
| --- | --- |
| `getConfig()` | Returns current config snapshot |
| `updateConfig(patch)` | Merges a patch into global config |

## Usage

```js
await box.scraper.home('in');
await box.wrapper.ping();
await box.webficScraper.chapterList(21000205228, 1, 'in');
await box.webficWrapper.getCategories();

box.updateConfig({ proxy: 'http://proxy:8080' });
```
