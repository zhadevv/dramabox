export function installGenre(proto) {
  proto.genreList = async function genreList(lang = this.language) {
    const receivedAt = Date.now();
    try {
      const pp = await this._next({ lang, segments: ['genres'] });
      return this._ok((pp.types || []).map((t) => ({
        id: t.id,
        name: t.name,
        replaceName: t.replaceName,
        checked: t.checked
      })), { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  };

  proto.genre = async function genre(genreId = 0, pageNo = 1, lang = this.language) {
    const receivedAt = Date.now();
    try {
      const segs = ['genres', String(genreId), String(pageNo)];
      const pp = await this._next({ lang, segments: segs });
      const items = pp.bookList || [];
      return this._ok({
        typeTwoId: pp.typeTwoId,
        typeTwoName: pp.typeTwoName,
        page: pp.pageNo || pageNo,
        pages: pp.pages,
        results: items.map((b) => this._book(b))
      }, {
        receivedAt,
        pagination: this._offsetPagination({ page: pp.pageNo || pageNo, perPage: items.length, totalItems: (pp.pages || 1) * Math.max(items.length, 1) })
      });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  };
}
