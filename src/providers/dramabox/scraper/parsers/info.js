export function installInfo(proto) {
  proto.info = async function info(bookId, lang = this.language) {
    const receivedAt = Date.now();
    if (!bookId) {
      return this._error({ status: 400, code: 'VALIDATION_ERROR', message: 'Book ID is required', target: 'bookId' });
    }
    try {
      const cacheKey = this.cache.key('db:info', bookId, lang);
      const cached = this._cacheGet(cacheKey);
      if (cached) {
        return this._ok(cached, { receivedAt, cache: { hit: true, ttlSeconds: this.cache.ttl, etag: null } });
      }
      const pp = await this._next({ lang, segments: ['movie', String(bookId)] });
      if (!pp.bookInfo) {
        return this._error({ status: 404, code: 'NOT_FOUND', message: 'Drama not found', target: 'bookId' });
      }
      const data = {
        info: this._book(pp.bookInfo),
        chapters: (pp.chapterList || []).map((c) => ({
          id: c.id,
          chapterId: String(c.id),
          index: c.index,
          indexStr: c.indexStr,
          name: c.name,
          chapterName: c.name,
          unlock: !!c.unlock,
          isLocked: !c.unlock,
          duration: c.duration,
          cover: c.cover,
          chapterPrice: c.chapterPrice,
          mp4: c.mp4,
          m3u8Url: c.m3u8Url
        })),
        recommends: (pp.recommends || []).map((r) => this._book(r)),
        languages: pp.languages,
        tabData: pp.tabData,
        sourceBookId: pp.sourceBookId
      };
      this._cacheSet(cacheKey, data, 600);
      return this._ok(data, { receivedAt, cache: { hit: false, ttlSeconds: 600, etag: null } });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  };
}
