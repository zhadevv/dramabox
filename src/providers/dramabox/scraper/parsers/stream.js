export function installStream(proto) {
  proto.stream = async function stream(bookId, epNum, lang = this.language) {
    const receivedAt = Date.now();
    const result = await this.info(bookId, lang);
    if (!result.success) return result;
    const ep = Number(epNum);
    const chapter = (result.data.chapters || []).find(
      (c) => c.index === ep || String(c.id) === String(epNum)
    );
    if (!chapter) {
      return this._error({ status: 404, code: 'NOT_FOUND', message: `Episode ${epNum} not found`, target: 'epNum' });
    }
    return this._ok({
      chapter,
      mp4: chapter.mp4,
      m3u8Url: chapter.m3u8Url,
      unlock: chapter.unlock
    }, { receivedAt, pagination: { type: 'none' } });
  };
}
