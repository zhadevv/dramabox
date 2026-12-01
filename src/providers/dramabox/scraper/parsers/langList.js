export function installLangList(proto) {
  proto.langList = async function langList() {
    const receivedAt = Date.now();
    try {
      const html = await this._html(this._langPath(this.language) || '/');
      const langs = [...new Set(
        (html.match(/href="\/(en|in|th|vi|id|ja|ko|es|pt|fr|de|tr|pl|ar|tl)(?:\/|")/g) || [])
          .map((x) => x.replace(/href="\/|\/|"/g, ''))
      )];
      return this._ok(langs.length ? langs : ['en', 'in'], { message: null, receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  };
}
