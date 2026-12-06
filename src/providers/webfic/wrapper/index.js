import { BaseProvider } from '../../../core/base-provider.js';
import { webficRequest } from '../../../core/client/request.js';
import { WebficScraper } from '../scraper/index.js';

export class WebficWrapper extends BaseProvider {
  constructor(options = {}) {
    super(options);
  }

  async request(endpoint, payload = {}, method = 'POST') {
    return webficRequest(endpoint, payload, {
      method,
      language: this.language,
      cookie: this.cookie
    });
  }

  async ping() {
    const categories = await this.getCategories(1, 1);
    return this._ok({ webfic: 'ok', categories: (categories.data || []).length });
  }

  async getCategories(pageNo = 1, pageSize = 30) {
    const receivedAt = Date.now();
    try {
      const data = await this.request('/webfic/home/browse', { typeTwoId: 0, pageNo, pageSize });
      const categories = (data?.data?.types || []).map((item) => ({
        typeTwoId: item.id ?? item.typeTwoId,
        typeTwoName: item.name ?? item.typeTwoName,
        replaceName: item.replaceName,
        cover: item.cover,
        count: item.count
      }));
      return this._ok(categories, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async getBooksByCategory(typeTwoId = 0, pageNo = 1, pageSize = 10) {
    const receivedAt = Date.now();
    try {
      const data = await this.request('/webfic/home/browse', { typeTwoId, pageNo, pageSize });
      const books = (data?.data?.bookList || []).map((book) => ({
        id: book.bookId,
        bookId: book.bookId,
        bookName: book.bookName,
        cover: book.cover,
        introduction: book.introduction,
        chapterCount: book.chapterCount,
        playCount: book.followCount,
        ratings: book.ratings,
        totalWords: book.totalWords
      }));
      return this._ok(books, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async searchDramaIndex() {
    const receivedAt = Date.now();
    try {
      const data = await this.request('/webfic/book/search/index', { language: this.language, compliance: 0 });
      const list = (data?.data || []).map((item) => ({
        bookId: item.bookId,
        bookName: item.bookName,
        language: item.language,
        hotCode: item.hotCode,
        rankType: item.rankType,
        sort: item.sort
      }));
      return this._ok(list, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async getDramaDetailV2(bookId) {
    const receivedAt = Date.now();
    if (!bookId) return this._error({ status: 400, code: 'VALIDATION_ERROR', message: 'Book ID is required', target: 'bookId' });
    try {
      const data = await this.request(
        `/webfic/book/detail/v2?id=${bookId}&language=${this.language}`,
        { id: bookId, language: this.language },
        'GET'
      );
      if (data?.success && !data?.data) {
        const scraper = new WebficScraper({ language: this.language, proxy: this.proxy, timeout: this.timeout });
        const fallback = await scraper.info(bookId, this.language);
        if (fallback.success) return fallback;
        return this._error({ status: 404, code: 'NOT_FOUND', message: 'Drama not found', target: 'bookId' });
      }
      if (!data?.success) {
        return this._error({ status: 404, code: 'NOT_FOUND', message: data?.message || 'Drama not found', target: 'bookId' });
      }
      return this._ok(data.data, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async stream(bookId, chapterId, lang = this.language) {
    const scraper = new WebficScraper({ language: lang, proxy: this.proxy, timeout: this.timeout });
    return scraper.stream(bookId, chapterId, lang);
  }

  async login(credentials = {}) {
    try {
      const data = await this.request('/webfic/user/v2/login', credentials, 'POST');
      return this._ok(data?.data, { message: data?.message || null });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async register(payload = {}) {
    try {
      const data = await this.request('/webfic/user/v2/register', payload, 'POST');
      return this._ok(data?.data, { message: data?.message || null });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }
}

export default WebficWrapper;
