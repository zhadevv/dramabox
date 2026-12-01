import { BaseProvider } from '../../../core/base-provider.js';
import { config } from '../../../core/config.js';
import { getToken, clearTokenCache, generateToken } from '../../../core/auth/token.js';
import { sapiRequest, webficRequest } from '../../../core/client/request.js';
import { ZdError } from '../../../core/error.js';

export class DramaboxWrapper extends BaseProvider {
  constructor(options = {}) {
    super(options);
    this.version = options.version || config.version;
  }

  _session() {
    return { language: this.language, proxy: this.proxy };
  }

  async _sapi(endpoint, payload = {}, retryAuth = true) {
    try {
      const tokenData = await getToken(this._session());
      return await sapiRequest(endpoint, payload, { tokenData, language: this.language, proxy: this.proxy });
    } catch (error) {
      if (retryAuth && (error.statusCode === 401 || error.code === 401 || /token/i.test(error.message || ''))) {
        await generateToken({ ...this._session(), force: true });
        return this._sapi(endpoint, payload, false);
      }
      throw error;
    }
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
      playCount: item.playCount,
      tagV3s: item.tagV3s || [],
      status: item.isEnd === 1 ? 'completed' : 'ongoing',
      corner: item.corner
    };
  }

  _wrap(fn) {
    return async (...args) => {
      const receivedAt = Date.now();
      try {
        const result = await fn(...args);
        return this._ok(result.data ?? result, { receivedAt, pagination: result.pagination || { type: 'none' }, cache: result.cache || { hit: false, ttlSeconds: 0, etag: null } });
      } catch (error) {
        if (error instanceof ZdError) {
          return this._error({ status: 502, code: error.code, message: error.message, details: error.details });
        }
        return this._error({ status: 500, code: 'INTERNAL_ERROR', message: error.message });
      }
    };
  }

  async getToken() {
    try {
      const token = await generateToken(this._session());
      return this._ok({ token: token.token, expiry: token.expiry, deviceId: token.deviceId, androidId: token.androidId });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async ping() {
    try {
      const token = await generateToken(this._session());
      return this._ok({ token: token.token.slice(0, 30) + '...', deviceId: token.deviceId, expiry: token.expiry, source: token.source });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async getLatest(pageNo = 1) {
    const receivedAt = Date.now();
    try {
      const cacheKey = this.cache.key('latest', pageNo);
      const cached = this._cacheGet(cacheKey);
      if (cached) return this._ok(cached, { receivedAt, cache: { hit: true, ttlSeconds: this.cache.ttl, etag: null } });
      const data = await this._sapi('/drama-box/he001/theater', {
        newChannelStyle: 1, isNeedRank: 1, pageNo, index: 1, channelId: 48
      });
      const results = [];
      for (const column of data?.data?.columnVoList || []) {
        for (const book of column.bookList || []) results.push(this._book(book));
      }
      const payload = { page: pageNo, total: results.length, results };
      this._cacheSet(cacheKey, payload);
      return this._ok(payload, { receivedAt, cache: { hit: false, ttlSeconds: this.cache.ttl, etag: null } });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async getVip() {
    const receivedAt = Date.now();
    try {
      const data = await this._sapi('/drama-box/he001/theater', {
        homePageStyle: 0, isNeedRank: 1, index: 4, type: 0, channelId: 205
      });
      const results = [];
      for (const column of data?.data?.columnVoList || []) {
        for (const book of column.bookList || []) results.push(this._book(book));
      }
      return this._ok({ total: results.length, results }, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async getTrending() {
    const receivedAt = Date.now();
    try {
      const data = await this._sapi('/drama-box/he001/theater', {
        newChannelStyle: 1, isNeedRank: 1, pageNo: 1, index: 0, channelId: 175
      });
      const results = [];
      for (const column of data?.data?.columnVoList || []) {
        for (const book of column.bookList || []) results.push(this._book(book));
      }
      const sliced = results.slice(0, 20);
      return this._ok({ total: sliced.length, results: sliced }, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async getHomepage() {
    const receivedAt = Date.now();
    try {
      const [latest, trending, recommended] = await Promise.all([
        this.getLatest(1), this.getTrending(), this.getRecommendedBooks()
      ]);
      return this._ok({ latest: latest.data, trending: trending.data, recommended: recommended.data }, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async getForYou(pageNo = 1) {
    const receivedAt = Date.now();
    try {
      const data = await this._sapi('/drama-box/he001/recommendBook', {
        isNeedRank: 1, specialColumnId: 0, pageNo
      });
      const items = (data?.data?.recommendList?.records || []).map((b) => this._book(b));
      return this._ok({ items, pagination: { currentPage: pageNo } }, {
        receivedAt,
        pagination: this._offsetPagination({ page: pageNo, perPage: items.length, totalItems: items.length })
      });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async getRecommendedBooks() {
    const receivedAt = Date.now();
    try {
      const data = await this._sapi('/drama-box/he001/recommendBook', {
        isNeedRank: 1, newChannelStyle: 1, specialColumnId: 0, pageNo: 1, channelId: 43
      });
      const rawList = data?.data?.recommendList?.records || [];
      const books = this._flatten(rawList).map((b) => this._book(b));
      return this._ok(books, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async getRandomDrama() {
    const receivedAt = Date.now();
    try {
      const pageNo = Math.floor(Math.random() * 2) + 1;
      const data = await this._sapi('/drama-box/he001/recommendChannel', {
        pageNo, pageFlag: '', startType: 0, firstStartUp: false
      });
      const items = (data?.data?.chapterList || []).map((b) => this._book(b));
      const randomItem = items.length ? items[Math.floor(Math.random() * items.length)] : null;
      return this._ok(randomItem, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async getComingSoon() {
    const receivedAt = Date.now();
    try {
      const data = await this._sapi('/drama-box/he001/reserveBook', {});
      const items = (data?.data?.reserveBookList || []).map((b) => this._book({ ...b, isEnd: 0 }));
      return this._ok(items, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async getPopularSearch() {
    const receivedAt = Date.now();
    try {
      const data = await this._sapi('/drama-box/he001/rank', { rankType: 2 });
      const items = (data?.data?.rankList || []).map((b) => this._book(b));
      return this._ok(items, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async getDramaList(pageNo = 1, pageSize = 10) {
    const receivedAt = Date.now();
    try {
      const data = await this._sapi('/drama-box/he001/classify', {
        typeList: pageNo == 1 ? [] : [
          { type: 1, value: '' }, { type: 2, value: '' }, { type: 3, value: '' },
          { type: 4, value: '' }, { type: 4, value: '' }, { type: 5, value: '1' }
        ],
        showLabels: false,
        pageNo: String(pageNo),
        pageSize: String(pageSize)
      });
      const rawList = data?.data?.classifyBookList?.records || [];
      const isMore = data?.data?.classifyBookList?.isMore || 0;
      const unique = this._uniqueById(this._flatten(rawList));
      const books = unique.map((b) => this._book(b));
      return this._ok({ isMore: isMore == 1, book: books }, {
        receivedAt,
        pagination: this._offsetPagination({ page: pageNo, perPage: pageSize, totalItems: isMore == 1 ? pageNo * pageSize + 1 : books.length })
      });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async getCategories(pageNo = 1, pageSize = 30) {
    const receivedAt = Date.now();
    try {
      const data = await webficRequest('/webfic/home/browse', { typeTwoId: 0, pageNo, pageSize }, this._session());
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
      const data = await webficRequest('/webfic/home/browse', { typeTwoId, pageNo, pageSize }, this._session());
      const books = (data?.data?.bookList || []).map((b) => ({
        id: b.bookId,
        bookId: b.bookId,
        bookName: b.bookName,
        cover: b.cover,
        introduction: b.introduction,
        chapterCount: b.chapterCount,
        playCount: b.followCount,
        ratings: b.ratings,
        totalWords: b.totalWords
      }));
      return this._ok(books, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async getDubIndo(classify = '1', page = 1, pageSize = 15) {
    const receivedAt = Date.now();
    try {
      const data = await this._sapi('/drama-box/he001/classify', {
        typeList: [
          { type: 1, value: '' }, { type: 2, value: '1' }, { type: 3, value: '' },
          { type: 4, value: '' }, { type: 4, value: '' }, { type: 5, value: classify }
        ],
        showLabels: false,
        pageNo: page,
        pageSize
      });
      const items = (data?.data?.classifyBookList?.records || []).map((b) => this._book(b));
      return this._ok({
        items,
        pagination: { currentPage: page, hasNext: data?.data?.classifyBookList?.isMore !== 0, pageSize }
      }, {
        receivedAt,
        pagination: this._offsetPagination({ page, perPage: pageSize, totalItems: items.length })
      });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async getDramaDetail(bookId) {
    const receivedAt = Date.now();
    if (!bookId) return this._error({ status: 400, code: 'VALIDATION_ERROR', message: 'Book ID is required', target: 'bookId' });
    try {
      const data = await this._sapi('/drama-box/chapterv2/detail', { needRecommend: true, from: 'book_album', bookId });
      let bookData = data?.data?.book;
      if (!bookData) {
        const v2 = await this.getDramaDetailV2(bookId);
        if (v2.success && v2.data?.info) {
          return this._ok({ detail: v2.data.info, recommendations: [] }, { receivedAt });
        }
        return this._error({ status: 404, code: 'NOT_FOUND', message: 'Drama not found', target: 'bookId' });
      }
      const detail = this._book(bookData);
      const recommendations = (data?.data?.recommendList?.records || []).map((r) => this._book(r));
      return this._ok({ detail, recommendations }, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async getDramaDetailV2(bookId) {
    const receivedAt = Date.now();
    if (!bookId) return this._error({ status: 400, code: 'VALIDATION_ERROR', message: 'Book ID is required', target: 'bookId' });
    try {
      const data = await webficRequest(
        `/webfic/book/detail/v2?id=${bookId}&language=${this.language}`,
        { id: bookId, language: this.language },
        { ...this._session(), method: 'GET' }
      );
      if (!data?.data?.book) {
        return this._error({ status: 404, code: 'NOT_FOUND', message: 'Drama not found', target: 'bookId' });
      }
      return this._ok({
        info: this._book(data.data.book),
        chapters: (data.data.chapterList || []).map((ch) => ({ index: ch.index, id: ch.id })),
        recommends: (data.data.recommendList || []).map((r) => this._book(r))
      }, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async getRelatedDramas(bookId) {
    const detail = await this.getDramaDetail(bookId);
    if (!detail.success) return detail;
    const receivedAt = Date.now();
    const results = (detail.data.recommendations || []).slice(0, 10);
    return this._ok({ bookId, total: results.length, results }, { receivedAt });
  }

  async getChapters(bookId) {
    const receivedAt = Date.now();
    if (!bookId) return this._error({ status: 400, code: 'VALIDATION_ERROR', message: 'Book ID is required', target: 'bookId' });
    try {
      const data = await this._sapi('/drama-box/chapterv2/batch/load', {
        boundaryIndex: 0, comingPlaySectionId: -1, index: 1, currencyPlaySource: 'discover_new_rec_new',
        needEndRecommend: 0, currencyPlaySourceName: '', preLoad: false, rid: '', pullCid: '',
        loadDirection: 0, bookId
      });
      const chapterList = data?.data?.chapterList || [];
      const chapters = chapterList.map((chapter) => {
        const cdn = chapter.cdnList?.find((c) => c.isDefault === 1) || chapter.cdnList?.[0];
        const videoPathItem = (cdn?.videoPathList || []).find((v) => v.isDefault === 1) || cdn?.videoPathList?.[0];
        return {
          chapterId: chapter.chapterId,
          chapterIndex: chapter.chapterIndex,
          chapterName: chapter.chapterName,
          chapterIndexStr: chapter.chapterIndexStr,
          duration: chapter.duration,
          cover: chapter.cover,
          cdnList: chapter.cdnList,
          videoPath: videoPathItem?.videoPath,
          isCharge: chapter.isCharge === 1,
          isLocked: chapter.isCharge === 1
        };
      });
      return this._ok({ bookId, totalChapters: data?.data?.chapterCount || 0, chapters }, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async getEpisodeDetails(bookId, episodeIndex) {
    const chapters = await this.getChapters(bookId);
    if (!chapters.success) return chapters;
    const receivedAt = Date.now();
    const chapter = chapters.data.chapters.find((c) => c.chapterIndex === episodeIndex);
    if (!chapter) {
      return this._error({ status: 404, code: 'NOT_FOUND', message: 'Episode not found', target: 'episodeIndex' });
    }
    const stream = await this.getStreamUrl(bookId, episodeIndex);
    return this._ok({
      bookId,
      episode: {
        index: chapter.chapterIndex,
        name: chapter.chapterName,
        cover: chapter.cover,
        duration: chapter.duration,
        videoPath: chapter.videoPath,
        stream: stream.data
      },
      nextEpisode: chapters.data.chapters.find((c) => c.chapterIndex === episodeIndex + 1) || null,
      prevEpisode: chapters.data.chapters.find((c) => c.chapterIndex === episodeIndex - 1) || null
    }, { receivedAt });
  }

  async getStreamUrl(bookId, episode) {
    const receivedAt = Date.now();
    const chapters = await this.getChapters(bookId);
    if (!chapters.success) return chapters;
    const chapter = chapters.data.chapters.find(
      (c) => c.chapterIndex === episode || c.chapterIndex === Number(episode)
    );
    if (!chapter || !chapter.videoPath) {
      return this._error({ status: 404, code: 'NOT_FOUND', message: 'Episode not found or locked', target: 'episode' });
    }
    return this._ok({
      status: 'success',
      apiBy: 'dramabox',
      data: {
        bookId: String(bookId),
        allEps: chapters.data.totalChapters,
        chapter: {
          id: chapter.chapterId,
          index: chapter.chapterIndex,
          indexCode: chapter.chapterIndexStr,
          duration: chapter.duration,
          cover: chapter.cover,
          video: { mp4: chapter.videoPath, m3u8Url: null }
        }
      }
    }, { receivedAt });
  }

  async batchDownload(bookId) {
    const receivedAt = Date.now();
    try {
      const fetchBatch = async (index, retryCount = 0) => {
        try {
          return await this._sapi('/drama-box/chapterv2/batch/load', {
            boundaryIndex: 0, comingPlaySectionId: -1, index, currencyPlaySourceName: '首页发现_Untukmu_推荐列表',
            rid: '', enterReaderChapterIndex: 0, loadDirection: 1, startUpKey: '10942710-5e9e-48f2-8927-7c387e6f5fac',
            bookId, currencyPlaySource: 'discover_175_rec', needEndRecommend: 0, preLoad: false, pullCid: ''
          });
        } catch (error) {
          if (retryCount < 2) {
            await new Promise((resolve) => setTimeout(resolve, 1000));
            return fetchBatch(index, retryCount + 1);
          }
          throw error;
        }
      };

      const first = await fetchBatch(1);
      const result = [];
      const totalChapters = first?.data?.chapterCount || 0;
      if (first?.data?.chapterList) result.push(...first.data.chapterList);
      let currentIdx = 6;
      while (currentIdx <= totalChapters) {
        const batch = await fetchBatch(currentIdx);
        if (batch?.data?.chapterList?.length) result.push(...batch.data.chapterList);
        currentIdx += 5;
        await new Promise((resolve) => setTimeout(resolve, 500));
      }
      const uniqueMap = new Map();
      for (const item of result) uniqueMap.set(item.chapterId, item);
      const episodes = [...uniqueMap.values()]
        .sort((a, b) => (a.chapterIndex || 0) - (b.chapterIndex || 0))
        .map((ch) => {
          const cdn = ch.cdnList?.find((c) => c.isDefault === 1) || ch.cdnList?.[0];
          const preferred = cdn?.videoPathList?.find((v) => v.isDefault === 1)
            || cdn?.videoPathList?.find((v) => v.quality === 1080)
            || cdn?.videoPathList?.find((v) => v.quality === 720)
            || cdn?.videoPathList?.[0];
          return {
            chapterId: ch.chapterId,
            chapterIndex: ch.chapterIndex,
            chapterName: ch.chapterName,
            videoPath: preferred?.videoPath || 'N/A'
          };
        });
      return this._ok({ bookId, totalEpisodes: episodes.length, episodes }, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async searchDramaIndex() {
    const receivedAt = Date.now();
    try {
      const data = await this._sapi('/drama-box/search/index', {});
      const results = (data?.data?.hotVideoList || []).map((item) => ({
        bookId: item.bookId,
        bookName: item.bookName,
        cover: item.cover,
        introduction: item.introduction,
        playCount: item.playCount
      }));
      return this._ok(results, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async searchDrama(keyword, pageNo = 1, pageSize = 20) {
    const receivedAt = Date.now();
    if (!keyword || !keyword.trim()) return this._error({ status: 400, code: 'VALIDATION_ERROR', message: 'Keyword is required', target: 'keyword' });
    try {
      const data = await this._sapi('/drama-box/search/search', {
        searchSource: '搜索按钮', pageNo, pageSize, from: 'search_sug', keyword
      });
      const books = (data?.data?.searchList || []).map((book) => ({
        id: book.bookId,
        name: book.bookName,
        cover: book.cover,
        introduction: book.introduction,
        tags: book.tagNames || [],
        playCount: book.playCount
      }));
      const isMore = data?.data?.isMore;
      return this._ok({ isMore: isMore == 1, book: books }, {
        receivedAt,
        pagination: this._offsetPagination({ page: pageNo, perPage: pageSize, totalItems: isMore == 1 ? pageNo * pageSize + 1 : books.length })
      });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async suggestSearch(keyword) {
    const receivedAt = Date.now();
    if (!keyword || !keyword.trim()) return this._error({ status: 400, code: 'VALIDATION_ERROR', message: 'Keyword is required', target: 'keyword' });
    try {
      const data = await this._sapi('/drama-box/search/suggest', { keyword });
      const results = (data?.data?.suggestList || []).map((item) => ({
        bookId: item.bookId,
        bookName: item.bookName.replace(/\s+/g, '-'),
        cover: item.cover,
        introduction: item.introduction
      }));
      return this._ok(results, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async advancedSearch(keyword, filters = {}) {
    const receivedAt = Date.now();
    try {
      const pageNo = filters?.pageNo || 1;
      const pageSize = filters?.pageSize || 20;
      const data = keyword
        ? await this._sapi('/drama-box/search/search', { searchSource: '搜索按钮', pageNo, pageSize, from: 'search_sug', keyword })
        : await this._sapi('/drama-box/he001/classify', {
            typeList: filters?.type ? [{ type: 1, value: filters.type }] : [],
            showLabels: false,
            pageNo: String(pageNo),
            pageSize: String(pageSize)
          });
      const rawResult = data?.data?.searchList || data?.data?.classifyBookList?.records || [];
      const isMore = data?.data?.isMore || data?.data?.classifyBookList?.isMore || 0;
      const books = rawResult.map((book) => ({
        id: book.bookId,
        name: book.bookName,
        cover: book.cover || book.coverWap,
        introduction: book.introduction,
        tags: book.tagNames || book.tagV3s || [],
        playCount: book.playCount,
        chapterCount: book.chapterCount
      }));
      return this._ok({ isMore: isMore == 1, page: pageNo, pageSize, total: books.length, filters, results: books }, {
        receivedAt,
        pagination: this._offsetPagination({ page: pageNo, perPage: pageSize, totalItems: books.length })
      });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async login(credentials = {}) {
    try {
      const data = await webficRequest('/webfic/user/v2/login', credentials, this._session());
      return this._ok(data?.data, { message: data?.message || null });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async register(payload = {}) {
    try {
      const data = await webficRequest('/webfic/user/v2/register', payload, this._session());
      return this._ok(data?.data, { message: data?.message || null });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  getConfig() {
    return this._ok({ language: this.language, timeout: this.timeout, proxy: this.proxy, version: this.version });
  }

  clearCache() {
    this.cache.flush();
    clearTokenCache();
    return this._ok(null, { message: 'Cache cleared successfully' });
  }

  getCacheStats() {
    return this._ok(this.cache.stats());
  }

  _flatten(list) {
    return list.flatMap((item) => (item.cardType === 3 && item.tagCardVo?.tagBooks ? item.tagCardVo.tagBooks : [item]));
  }

  _uniqueById(list) {
    const seen = new Set();
    return list.filter((item) => {
      if (seen.has(item.bookId)) return false;
      seen.add(item.bookId);
      return true;
    });
  }
}

export default DramaboxWrapper;
