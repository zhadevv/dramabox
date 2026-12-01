export function installHome(proto) {
  proto.home = async function home(lang = this.language) {
    const receivedAt = Date.now();
    try {
      const pp = await this._next({ lang, segments: [] });
      const books = (items) => (items || []).map((b) => this._book(b));
      return this._ok({
        bigList: books(pp.bigList),
        smallData: (pp.smallData || []).map((s) => ({
          id: s.id,
          name: s.name,
          style: s.style,
          items: books(s.items)
        }))
      }, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  };
}
