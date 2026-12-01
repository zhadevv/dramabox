export function installCast(proto) {
  proto.cast = async function cast(castId, pageNo = 1, lang = this.language) {
    const receivedAt = Date.now();
    try {
      const segs = ['name', String(castId)];
      if (pageNo > 1) segs.push(String(pageNo));
      const pp = await this._next({ lang, segments: segs });
      const items = pp.actorData || [];
      return this._ok({
        performer: {
          id: pp.performerId,
          name: pp.performerName,
          avatar: pp.performerAvatar,
          introduction: pp.introduction
        },
        page: pp.pageNo || pageNo,
        pages: pp.pages,
        books: items.map((b) => this._book(b))
      }, {
        receivedAt,
        pagination: this._offsetPagination({ page: pp.pageNo || pageNo, perPage: items.length, totalItems: items.length })
      });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  };
}
