export function installChannel(proto) {
  proto.channel = async function channel(slug, pageNo = 1, lang = this.language) {
    const receivedAt = Date.now();
    try {
      const segs = ['channel', String(slug)];
      if (pageNo > 1) segs.push(String(pageNo));
      const pp = await this._next({ lang, segments: segs });
      const more = pp.moreData || {};
      return this._ok({
        positionName: pp.positionName,
        page: pp.pageNo || pageNo,
        pages: pp.pages,
        items: (more.items || []).map((b) => this._book(b))
      }, {
        receivedAt,
        pagination: this._offsetPagination({ page: pp.pageNo || pageNo, perPage: (more.items || []).length, totalItems: (more.items || []).length })
      });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  };

  proto.channelList = async function channelList(lang = this.language) {
    const receivedAt = Date.now();
    const candidates = ['must-sees', 'trending', 'hidden-gems', 'popular', 'new', 'recommended', 'ranking', 'latest', 'vip', 'top'];
    const channels = [];
    for (const slug of candidates) {
      try {
        const pp = await this._next({ lang, segments: ['channel', slug] });
        if (pp.positionName && pp.moreData?.items) {
          channels.push({ slug, name: pp.positionName, pages: pp.pages });
        }
      } catch {
        // slug tidak valid
      }
    }
    return this._ok(channels, { receivedAt });
  };
}
