import { BaseProvider } from '../../../core/base-provider.js';
import { config } from '../../../core/config.js';
import { fetchBuildId, fetchNextJson } from '../../../core/client/webfetch.js';
import { httpRequest } from '../../../core/client/http.js';
import { installLangList } from './parsers/langList.js';
import { installHome } from './parsers/home.js';
import { installChannel } from './parsers/channel.js';
import { installGenre } from './parsers/genre.js';
import { installSearch } from './parsers/search.js';
import { installCast } from './parsers/cast.js';
import { installInfo } from './parsers/info.js';
import { installStream } from './parsers/stream.js';

export class DramaboxScraper extends BaseProvider {
  constructor(options = {}) {
    super(options);
    this.host = options.host || config.dramaboxWebUrl;
    this._buildCache = new Map();
    installLangList(this);
    installHome(this);
    installChannel(this);
    installGenre(this);
    installSearch(this);
    installCast(this);
    installInfo(this);
    installStream(this);
  }

  _langPath(lang) {
    return !lang || lang === 'en' ? '' : `/${lang}`;
  }

  async _buildId(lang) {
    const key = lang || '';
    if (this._buildCache.has(key)) return this._buildCache.get(key);
    const id = await fetchBuildId(this.host, this._langPath(lang), this.proxy, this.timeout, this.retries);
    this._buildCache.set(key, id);
    return id;
  }

  async _next({ lang, segments = [], query = '' }) {
    const buildId = await this._buildId(lang);
    return fetchNextJson({
      host: this.host,
      langPath: this._langPath(lang),
      buildId,
      segments,
      query,
      proxy: this.proxy,
      timeout: this.timeout,
      retries: this.retries
    });
  }

  async _html(path) {
    const response = await httpRequest(`${this.host}${path}`, {
      proxy: this.proxy,
      timeout: this.timeout,
      retries: this.retries
    });
    return response.body;
  }

  _book(item) {
    if (!item) return null;
    return {
      id: item.bookId,
      bookId: item.bookId,
      bookName: item.bookName,
      cover: item.cover || item.coverWap,
      coverWap: item.coverWap || item.cover,
      introduction: item.introduction,
      chapterCount: item.chapterCount,
      playCount: item.viewCount ?? item.clickNum ?? item.followCount ?? undefined,
      tagV3s: item.tags || item.labels || [],
      status: item.status === 1 ? 'completed' : 'ongoing',
      author: item.author,
      ratings: item.ratings
    };
  }
}

export default DramaboxScraper;
