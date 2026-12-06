import { createDecipheriv, createHash } from 'node:crypto';
import { request } from 'undici';
import { BaseProvider } from '../../../core/base-provider.js';
import { config } from '../../../core/config.js';
import { getToken, clearTokenCache, generateToken } from '../../../core/auth/token.js';
import { sapiRequest, webficRequest } from '../../../core/client/request.js';
import { buildDispatcher } from '../../../core/client/http.js';
import { ZdError } from '../../../core/error.js';

const MASTER_KEY = Buffer.from('6eba09062155dcd2', 'utf8');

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

  _pickVideoPath(cdnList, quality) {
    const cdn = cdnList?.find((c) => c.isDefault === 1) || cdnList?.[0];
    const list = cdn?.videoPathList || [];
    if (!list.length) return { videoPath: undefined, quality: undefined, isDefault: false };
    let item;
    if (quality !== undefined && quality !== null && quality !== '') {
      const wanted = Number(quality);
      item = list.find((v) => Number(v.quality) === wanted) || list.find((v) => v.isDefault === 1) || list[0];
    } else {
      item = list.find((v) => v.isDefault === 1) || list.find((v) => Number(v.quality) === 1080) || list.find((v) => Number(v.quality) === 720) || list[0];
    }
    return { videoPath: item?.videoPath, quality: item?.quality, isDefault: item?.isDefault === 1 };
  }

  _normalizeQualities(chapter) {
    const cdn = chapter.cdnList?.find((c) => c.isDefault === 1) || chapter.cdnList?.[0];
    return (cdn?.videoPathList || []).map((v) => ({
      quality: v.quality,
      videoPath: v.videoPath,
      isDefault: v.isDefault === 1
    }));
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
        const picked = this._pickVideoPath(chapter.cdnList);
        return {
          chapterId: chapter.chapterId,
          chapterIndex: chapter.chapterIndex,
          chapterName: chapter.chapterName,
          chapterIndexStr: chapter.chapterIndexStr,
          duration: chapter.duration,
          cover: chapter.cover,
          cdnList: chapter.cdnList,
          videoPath: picked.videoPath,
          quality: picked.quality,
          qualities: this._normalizeQualities(chapter),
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
    const chapter = chapters.data.chapters.find(
      (c) => c.chapterIndex === episodeIndex || c.chapterId === String(episodeIndex)
    );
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

  async getStreamUrl(bookId, episode, quality) {
    const receivedAt = Date.now();
    const chapters = await this.getChapters(bookId);
    if (!chapters.success) return chapters;
    const chapter = chapters.data.chapters.find(
      (c) => c.chapterIndex === episode || c.chapterIndex === Number(episode) || c.chapterId === String(episode)
    );
    if (!chapter || !chapter.videoPath) {
      return this._error({ status: 404, code: 'NOT_FOUND', message: 'Episode not found or locked', target: 'episode' });
    }
    const picked = this._pickVideoPath(chapter.cdnList, quality);
    if (!picked.videoPath) {
      return this._error({ status: 404, code: 'NOT_FOUND', message: 'No video path available for episode', target: 'episode' });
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
          video: {
            mp4: picked.videoPath,
            m3u8Url: null,
            qualities: this._normalizeQualities(chapter),
            selectedQuality: picked.quality
          }
        }
      }
    }, { receivedAt });
  }

  async batchDownload(bookId, options = {}) {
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
          const picked = this._pickVideoPath(ch.cdnList, options.quality);
          return {
            chapterId: ch.chapterId,
            chapterIndex: ch.chapterIndex,
            chapterName: ch.chapterName,
            videoPath: picked.videoPath || 'N/A',
            quality: picked.quality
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

  _findBox(buf, s, e, t) {
    let p = s;
    while (p + 8 <= e) {
      const sz = buf.readUInt32BE(p);
      const tp = buf.toString('ascii', p + 4, p + 8);
      if (sz < 8) break;
      if (tp === t) return { s: p, e: Math.min(p + sz, e), d: p + 8 };
      p += sz;
    }
    return null;
  }

  _extractAliyunUri(data) {
    const keysStr = Buffer.from('keys');
    let ki = data.indexOf(keysStr);
    while (ki !== -1) {
      if (ki >= 4) {
        const boxSz = data.readUInt32BE(ki - 4);
        if (boxSz > 20 && boxSz < 10000) {
          ki -= 4;
          const keysSize = data.readUInt32BE(ki);
          const keysData = data.slice(ki + 8, ki + keysSize);
          const cnt = keysData.readUInt32BE(4);
          const names = [];
          let kp = 8;
          for (let i = 0; i < cnt && kp + 8 < keysData.length; i++) {
            const ks = keysData.readUInt32BE(kp);
            names.push(keysData.toString('utf8', kp + 8, kp + ks));
            kp += ks;
          }
          const ilstIdx0 = data.indexOf(Buffer.from('ilst'), ki);
          if (ilstIdx0 !== -1) {
            const ilstIdx = ilstIdx0 - 4;
            const ilstSize = data.readUInt32BE(ilstIdx);
            const ilst = data.slice(ilstIdx + 8, ilstIdx + ilstSize);
            let pos = 0;
            while (pos + 8 < ilst.length) {
              const itemSz = ilst.readUInt32BE(pos);
              if (itemSz < 8) break;
              const idx = ilst.readUInt32BE(pos + 4);
              if (pos + 24 <= pos + itemSz) {
                const dSz = ilst.readUInt32BE(pos + 8);
                const dTag = ilst.toString('ascii', pos + 12, pos + 16);
                if (dTag === 'data' && dSz > 16) {
                  const val = ilst.slice(pos + 24, pos + 8 + dSz);
                  const kn = names[idx - 1] || '';
                  if (kn.includes('PrivateKeyUri')) return val.toString('utf8').trim();
                }
              }
              pos += itemSz;
            }
          }
          break;
        }
      }
      ki = data.indexOf(keysStr, ki + 5);
    }
    return null;
  }

  _deriveAESKey(aliyunB64) {
    const encBlob = Buffer.from(aliyunB64, 'base64');
    const d1 = createDecipheriv('aes-128-cbc', MASTER_KEY, MASTER_KEY);
    d1.setAutoPadding(true);
    let jsonBuf = d1.update(encBlob);
    jsonBuf = Buffer.concat([jsonBuf, d1.final()]);
    const json = JSON.parse(jsonBuf.toString('utf8'));
    const { ClientRand, ServerRand, PlainText } = json;

    const md5cr = createHash('md5').update(ClientRand).digest();
    const keyA = md5cr.slice(4, 12).toString('hex');
    const keyAbuf = Buffer.from(keyA, 'utf8');

    const srBytes = Buffer.from(ServerRand, 'base64');
    const d2 = createDecipheriv('aes-128-cbc', keyAbuf, keyAbuf);
    d2.setAutoPadding(true);
    let srDec = d2.update(srBytes);
    srDec = Buffer.concat([srDec, d2.final()]);

    const md5c = createHash('md5').update(ClientRand + srDec.toString('utf8')).digest();
    const keyB = md5c.slice(4, 12).toString('hex');
    const keyBbuf = Buffer.from(keyB, 'utf8');

    const ptBytes = Buffer.from(PlainText, 'base64');
    const d3 = createDecipheriv('aes-128-cbc', keyBbuf, keyAbuf);
    d3.setAutoPadding(true);
    let ptDec = d3.update(ptBytes);
    ptDec = Buffer.concat([ptDec, d3.final()]);
    return Buffer.from(ptDec.toString('utf8'), 'base64');
  }

  _parseStsz(b, s, e) {
    const x = this._findBox(b, s, e, 'stsz');
    if (!x) return [];
    const d = x.d;
    const def = b.readUInt32BE(d + 4);
    const n = b.readUInt32BE(d + 8);
    const r = [];
    if (def === 0) {
      for (let i = 0; i < n; i++) r.push(b.readUInt32BE(d + 12 + i * 4));
    } else {
      for (let i = 0; i < n; i++) r.push(def);
    }
    return r;
  }

  _parseStco(b, s, e) {
    let x = this._findBox(b, s, e, 'stco');
    if (x) {
      const n = b.readUInt32BE(x.d + 4);
      const r = [];
      for (let i = 0; i < n; i++) r.push(b.readUInt32BE(x.d + 8 + i * 4));
      return r;
    }
    x = this._findBox(b, s, e, 'co64');
    if (x) {
      const n = b.readUInt32BE(x.d + 4);
      const r = [];
      for (let i = 0; i < n; i++) r.push(Number(b.readBigUInt64BE(x.d + 8 + i * 8)));
      return r;
    }
    return [];
  }

  _parseStsc(b, s, e) {
    const x = this._findBox(b, s, e, 'stsc');
    if (!x) return [];
    const n = b.readUInt32BE(x.d + 4);
    const r = [];
    for (let i = 0; i < n; i++) {
      r.push({
        fc: b.readUInt32BE(x.d + 8 + i * 12),
        spc: b.readUInt32BE(x.d + 12 + i * 12)
      });
    }
    return r;
  }

  _getSamples(b, ss, se) {
    const sz = this._parseStsz(b, ss, se);
    const ch = this._parseStco(b, ss, se);
    const sc = this._parseStsc(b, ss, se);
    const r = [];
    let si = 0;
    for (let ci = 0; ci < ch.length; ci++) {
      let spc = 1;
      for (let j = sc.length - 1; j >= 0; j--) {
        if (ci + 1 >= sc[j].fc) {
          spc = sc[j].spc;
          break;
        }
      }
      let off = ch[ci];
      for (let k = 0; k < spc && si < sz.length; k++) {
        r.push({ offset: off, size: sz[si] });
        off += sz[si];
        si++;
      }
    }
    return r;
  }

  _parseTracks(b) {
    const m = this._findBox(b, 0, b.length, 'moov');
    if (!m) return { video: [], audio: [] };
    const result = { video: [], audio: [] };
    let p = m.d;
    while (p + 8 <= m.e) {
      const sz = b.readUInt32BE(p);
      const tp = b.toString('ascii', p + 4, p + 8);
      const te = Math.min(p + sz, m.e);
      if (tp === 'trak') {
        const md = this._findBox(b, p + 8, te, 'mdia');
        if (md) {
          const hd = this._findBox(b, md.d, md.e, 'hdlr');
          if (hd) {
            const ht = b.toString('ascii', hd.d + 8, hd.d + 12);
            const mi = this._findBox(b, md.d, md.e, 'minf');
            if (mi) {
              const st = this._findBox(b, mi.d, mi.e, 'stbl');
              if (st) {
                const samples = this._getSamples(b, st.d, st.e);
                if (ht === 'vide') result.video = samples;
                else if (ht === 'soun') result.audio = samples;
              }
            }
          }
        }
      }
      p = te;
    }
    return result;
  }

  async _downloadBuffer(url) {
    let target = url;
    let redirects = 0;
    let raw;
    for (;;) {
      raw = await request(target, {
        method: 'GET',
        headers: {
          'user-agent': config.userAgent,
          accept: '*/*',
          'accept-encoding': 'identity'
        },
        dispatcher: buildDispatcher(this.proxy),
        headersTimeout: this.timeout,
        bodyTimeout: this.timeout
      });
      if (raw.statusCode >= 300 && raw.statusCode < 400 && raw.headers.location && redirects < 5) {
        target = new URL(raw.headers.location, target).href;
        redirects++;
        await raw.body.dump();
        continue;
      }
      break;
    }
    if (raw.statusCode !== 200) {
      throw new Error(`HTTP ${raw.statusCode}`);
    }
    const chunks = [];
    for await (const chunk of raw.body) chunks.push(Buffer.from(chunk));
    return Buffer.concat(chunks);
  }

  async decryptUrlVideo(url, options = {}) {
    const receivedAt = Date.now();
    if (!url || typeof url !== 'string') {
      return this._error({ status: 400, code: 'VALIDATION_ERROR', message: 'url is required', target: 'url' });
    }
    try {
      const data = await this._downloadBuffer(url);
      const b64 = this._extractAliyunUri(data);
      if (!b64) {
        return this._error({
          status: 422,
          code: 'NOT_ENCRYPTED',
          message: 'No Aliyun PrivateKeyUri found — video appears to be unencrypted',
          target: 'url'
        });
      }
      const aesKey = this._deriveAESKey(b64);
      const output = Buffer.from(data);
      const tracks = this._parseTracks(data);
      let videoSamples = 0;
      let audioSamples = 0;

      for (const track of tracks.video) {
        if (track.size < 16) continue;
        const nB = Math.floor(track.size / 16);
        const enc = data.slice(track.offset, track.offset + nB * 16);
        const d = createDecipheriv('aes-128-ecb', aesKey, null);
        d.setAutoPadding(false);
        const dec = Buffer.concat([d.update(enc), d.final()]);
        dec.copy(output, track.offset);
        videoSamples++;
      }
      for (const track of tracks.audio) {
        if (track.size < 16) continue;
        const nB = Math.floor(track.size / 16);
        const enc = data.slice(track.offset, track.offset + nB * 16);
        const d = createDecipheriv('aes-128-ecb', aesKey, null);
        d.setAutoPadding(false);
        const dec = Buffer.concat([d.update(enc), d.final()]);
        dec.copy(output, track.offset);
        audioSamples++;
      }

      if (options.outFile) {
        const fs = await import('node:fs');
        fs.writeFileSync(options.outFile, output);
      }

      const result = {
        url,
        encrypted: true,
        key: aesKey.toString('hex'),
        bytes: output.length,
        tracks: { video: videoSamples, audio: audioSamples },
        buffer: options.outFile ? undefined : output
      };
      return this._ok(result, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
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
