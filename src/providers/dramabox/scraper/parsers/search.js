export function installSearch(proto) {
  proto.search = async function search(keyword, pageNo = 1, lang = this.language) {
    const receivedAt = Date.now();
    if (!keyword || !keyword.trim()) {
      return this._error({ status: 400, code: 'VALIDATION_ERROR', message: 'Keyword is required', target: 'keyword' });
    }
    try {
      const segs = ['search'];
      if (pageNo > 1) segs.push(String(pageNo));
      const pp = await this._next({ lang, segments: segs, query: `searchValue=${encodeURIComponent(keyword)}` });
      const items = pp.bookList || [];
      return this._ok({
        page: pp.pageNo || pageNo,
        totalPage: pp.totalPage,
        totalNum: pp.totalNum,
        sValue: pp.sValue,
        isEmpty: pp.isEmpty,
        books: items.map((b) => this._book(b)),
        actors: pp.actorList || [],
        similar: (pp.similarList || []).map((b) => this._book(b))
      }, {
        receivedAt,
        pagination: this._offsetPagination({ page: pp.pageNo || pageNo, perPage: items.length, totalItems: pp.totalNum || 0 })
      });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  };
}
