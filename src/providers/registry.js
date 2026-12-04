import { DramaboxScraper } from './dramabox/scraper/index.js';
import { DramaboxWrapper } from './dramabox/wrapper/index.js';
import { WebficScraper } from './webfic/scraper/index.js';
import { WebficWrapper } from './webfic/wrapper/index.js';
import { MeloloWrapper } from './melolo/index.js';

export const registry = {
  dramabox: {
    scraper: DramaboxScraper,
    wrapper: DramaboxWrapper
  },
  webfic: {
    scraper: WebficScraper,
    wrapper: WebficWrapper
  },
  melolo: {
    wrapper: MeloloWrapper
  }
};

export function listProviders() {
  return Object.entries(registry).map(([id, provider]) => ({
    id,
    modes: Object.keys(provider)
  }));
}
