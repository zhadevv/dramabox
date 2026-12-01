import { config, getConfig, updateConfig } from '../core/config.js';
import { DramaboxScraper } from '../providers/dramabox/scraper/index.js';
import { DramaboxWrapper } from '../providers/dramabox/wrapper/index.js';
import { WebficScraper } from '../providers/webfic/scraper/index.js';
import { WebficWrapper } from '../providers/webfic/wrapper/index.js';

export class Dramabox {
  constructor(options = {}) {
    this.config = config;
    this.scraper = new DramaboxScraper(options);
    this.wrapper = new DramaboxWrapper(options);
    this.webficScraper = new WebficScraper(options);
    this.webficWrapper = new WebficWrapper(options);
  }

  getConfig() {
    return getConfig();
  }

  updateConfig(patch) {
    updateConfig(patch);
  }
}

export default Dramabox;
