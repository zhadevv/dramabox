import { BaseProvider } from '../../../core/base-provider.js';
import { config } from '../../../core/config.js';
import { httpRequest } from '../../../core/client/http.js';
import { pagePropsFromHtml } from '../../../core/client/webfetch.js';

export class WebficScraper extends BaseProvider {
  constructor(options = {}) {
    super(options);
    this.host = options.host || config.webficUrl;
  }

  _langPath(lang) {
    return !lang || lang === 'en' ? '' : `/${lang}`;
  }

  async _html(path) {
    const response = await httpRequest(`${this.host}${path}`, {
      proxy: this.proxy,
      timeout: this.timeout,
      retries: this.retries
    });
    return response.body;
  }

  async _pageProps(path) {
    const html = await this._html(path);
    const props = pagePropsFromHtml(html);
    if (!props) throw new Error('__NEXT_DATA__ not found');
    return props;
  }

  _book(item) {
    if (!item) return null;
    return {
      id: item.bookId,
      bookId: item.bookId,
      bookName: item.bookName,
      cover: item.cover,
      introduction: item.introduction,
      chapterCount: item.chapterCount,
      playCount: item.followCount,
      ratings: item.ratings,
      totalWords: item.totalWords,
      author: item.pseudonym,
      tags: item.labels || item.tags || []
    };
  }

  async langList() {
    const receivedAt = Date.now();
    try {
      const html = await this._html('/');
      const langs = [...new Set(
        (html.match(/href="\/(en|in|th|vi|id|ja|ko|es|pt|fr|de|tr|pl|ar|tl)(?:\/|")/g) || [])
          .map((x) => x.replace(/href="\/|\/|"/g, ''))
      )];
      return this._ok(langs.length ? langs : ['en', 'in'], { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async home(lang = this.language) {
    const receivedAt = Date.now();
    try {
      const path = this._langPath(lang) || '/';
      const pp = await this._pageProps(path);
      return this._ok({
        sections: (pp.homeData || []).map((s) => ({
          id: s.id,
          name: s.name,
          style: s.style,
          more: s.more,
          items: (s.items || []).map((i) => this._book(i))
        }))
      }, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async channel(lang = this.language) {
    const receivedAt = Date.now();
    try {
      const pp = await this._pageProps(`${this._langPath(lang)}/more/popular`);
      const items = pp.bookData || [];
      return this._ok({
        position: pp.position,
        page: pp.pageNo,
        pages: pp.pages,
        books: items.map((b) => this._book(b))
      }, {
        receivedAt,
        pagination: this._offsetPagination({ page: pp.pageNo || 1, perPage: items.length, totalItems: items.length })
      });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async genreList(lang = this.language) {
    const receivedAt = Date.now();
    try {
      const pp = await this._pageProps(`${this._langPath(lang)}/browse/0/all`);
      return this._ok((pp.types || []).map((t) => ({
        id: t.id,
        name: t.name,
        replaceName: t.replaceName,
        checked: t.checked
      })), { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async genre(genreId = 0, pageNo = 1, lang = this.language) {
    const receivedAt = Date.now();
    try {
      let slug = 'all';
      if (Number(genreId) !== 0) {
        const list = await this.genreList(lang);
        const found = (list.data || []).find((t) => String(t.id) === String(genreId));
        slug = found ? found.replaceName || String(found.name).toLowerCase().replace(/\s+/g, '-') : 'a';
      }
      let path = `${this._langPath(lang)}/browse/${genreId}/${slug}`;
      if (pageNo > 1) path += `/${pageNo}`;
      const pp = await this._pageProps(path);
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
  }

  async search(keyword, pageNo = 1, lang = this.language) {
    const receivedAt = Date.now();
    if (!keyword || !keyword.trim()) {
      return this._error({ status: 400, code: 'VALIDATION_ERROR', message: 'Keyword is required', target: 'keyword' });
    }
    try {
      let path = `${this._langPath(lang)}/search`;
      if (pageNo > 1) path += `/${pageNo}`;
      path += `?searchValue=${encodeURIComponent(keyword)}`;
      const pp = await this._pageProps(path);
      const items = pp.bookList || [];
      return this._ok({
        page: pp.current || pageNo,
        pages: pp.pages,
        total: pp.total,
        sValue: pp.sValue,
        isEmpty: pp.isEmpty,
        books: items.map((b) => this._book(b))
      }, {
        receivedAt,
        pagination: this._offsetPagination({ page: pp.current || pageNo, perPage: items.length, totalItems: pp.total || 0 })
      });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async info(bookId, lang = this.language) {
    const receivedAt = Date.now();
    if (!bookId) {
      return this._error({ status: 400, code: 'VALIDATION_ERROR', message: 'Book ID is required', target: 'bookId' });
    }
    try {
      const pp = await this._pageProps(`${this._langPath(lang)}/book_info/${bookId}/all/a`);
      return this._ok({
        info: this._book(pp.bookInfo),
        firstChapterId: pp.firstChapterId,
        recommends: (pp.recommendList || []).map((r) => this._book(r)),
        languages: pp.languages
      }, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async chapterList(bookId, pageNo = 1, lang = this.language) {
    const receivedAt = Date.now();
    if (!bookId) {
      return this._error({ status: 400, code: 'VALIDATION_ERROR', message: 'Book ID is required', target: 'bookId' });
    }
    try {
      let path = `${this._langPath(lang)}/catalog/${bookId}`;
      if (pageNo > 1) path += `/${pageNo}`;
      const pp = await this._pageProps(path);
      const items = pp.chapterList || [];
      return this._ok({
        bookId: pp.bookId,
        firstChapterId: pp.firstChapterId,
        page: pp.page || pageNo,
        totalPage: pp.totalPage,
        chapters: items.map((c) => ({
          id: c.id,
          chapterId: String(c.id),
          index: c.index,
          name: c.chapterName,
          chapterName: c.chapterName,
          unlock: !!c.unlock,
          isLocked: !c.unlock
        }))
      }, {
        receivedAt,
        pagination: this._offsetPagination({ page: pp.page || pageNo, perPage: items.length, totalItems: (pp.totalPage || 1) * Math.max(items.length, 1) })
      });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async stream(bookId, chapterNum, lang = this.language) {
    const receivedAt = Date.now();
    const first = await this.chapterList(bookId, 1, lang);
    if (!first.success) return first;
    const ep = Number(chapterNum);
    const matchChapter = (chapters) => (chapters || []).find(
      (c) => c.index === ep || String(c.id) === String(chapterNum)
    );
    let chapter = matchChapter(first.data.chapters);
    if (!chapter && first.data.totalPage > 1) {
      for (let page = 2; page <= first.data.totalPage; page++) {
        const next = await this.chapterList(bookId, page, lang);
        chapter = matchChapter(next.data?.chapters);
        if (chapter) break;
      }
    }
    if (!chapter) {
      return this._error({ status: 404, code: 'NOT_FOUND', message: `Chapter ${chapterNum} not found`, target: 'chapterNum' });
    }
    try {
      const pp = await this._pageProps(`${this._langPath(lang)}/book/a_${bookId}/Chapter-1_${chapter.id}`);
      return this._ok({
        chapter: {
          id: pp.chapterInfo?.id,
          chapterId: String(pp.chapterInfo?.id),
          name: pp.chapterInfo?.chapterName,
          index: pp.chapterInfo?.index,
          unlock: !!pp.chapterInfo?.unlock,
          price: pp.chapterInfo?.price,
          wordNum: pp.chapterInfo?.wordNum,
          content: pp.chapterInfo?.content,
          previewContent: pp.chapterInfo?.previewContent,
          allowCopy: pp.chapterInfo?.allowCopy,
          prevChapterId: pp.chapterInfo?.prevChapterId,
          nextChapterId: pp.chapterInfo?.nextChapterId
        },
        book: this._book(pp.bookInfo)
      }, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }
}

export default WebficScraper;
