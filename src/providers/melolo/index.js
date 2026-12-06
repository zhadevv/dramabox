import { BaseProvider } from '../../core/base-provider.js';
import { httpJson } from '../../core/client/http.js';
import { MELOLO_API_HOST, MELOLO_DEVICE_PROFILE, MELOLO_SUPPORTED_LANGUAGES } from './constants.js';
import { MeloloEndpoints } from './endpoints.js';

export class MeloloWrapper extends BaseProvider {
  constructor(options = {}) {
    super(options);
    this.host = options.host || MELOLO_API_HOST;
    this.profile = {
      params: {
        ...MELOLO_DEVICE_PROFILE.params,
        ...(options.language ? { language: options.language } : {})
      },
      headers: { ...MELOLO_DEVICE_PROFILE.headers, ...(options.headers || {}) }
    };
  }

  async langList() {
    const receivedAt = Date.now();
    return this._ok(MELOLO_SUPPORTED_LANGUAGES, { receivedAt });
  }

  _url(path, params = {}) {
    const q = { ...this.profile.params, ...params };
    const qs = new URLSearchParams(q).toString();
    return qs ? `${this.host}${path}?${qs}` : `${this.host}${path}`;
  }

  _headers() {
    return { ...this.profile.headers };
  }

  async _get(path, params = {}) {
    return httpJson(this._url(path, params), {
      method: 'GET',
      headers: this._headers(),
      proxy: this.proxy,
      timeout: this.timeout
    });
  }

  async _post(path, payload = {}, params = {}) {
    return httpJson(this._url(path, params), {
      method: 'POST',
      headers: { ...this._headers(), 'content-type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
      proxy: this.proxy,
      timeout: this.timeout
    });
  }

  async ping() {
    const receivedAt = Date.now();
    try {
      const data = await this._get(MeloloEndpoints.GET_CONFIG);
      return this._ok({ ok: true, config: data && data.data ? data.data : data }, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async categories() {
    const receivedAt = Date.now();
    try {
      const data = await this._get(MeloloEndpoints.CATEGORY_LIST);
      const list = data?.data || (Array.isArray(data) ? data : []);
      return this._ok(list, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async search(query, { offset = 0, limit = 20 } = {}) {
    const receivedAt = Date.now();
    if (!query || !query.trim()) {
      return this._error({ status: 400, code: 'VALIDATION_ERROR', message: 'query is required', target: 'query' });
    }
    try {
      const data = await this._get(MeloloEndpoints.SEARCH_PAGE, { query, offset, limit, search_scene: 0 });
      const list = data?.data || [];
      return this._ok(list, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async suggest(keyword) {
    const receivedAt = Date.now();
    if (!keyword || !keyword.trim()) {
      return this._error({ status: 400, code: 'VALIDATION_ERROR', message: 'keyword is required', target: 'keyword' });
    }
    try {
      const data = await this._get(MeloloEndpoints.SEARCH_SUGGEST, { keyword });
      return this._ok(data?.data || [], { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async bookDetail(bookId) {
    const receivedAt = Date.now();
    if (!bookId) {
      return this._error({ status: 400, code: 'VALIDATION_ERROR', message: 'bookId is required', target: 'bookId' });
    }
    try {
      const data = await this._get(MeloloEndpoints.BOOK_DETAIL, { book_id: String(bookId) });
      return this._ok(data?.data || data, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async directory(bookId) {
    const receivedAt = Date.now();
    if (!bookId) {
      return this._error({ status: 400, code: 'VALIDATION_ERROR', message: 'bookId is required', target: 'bookId' });
    }
    try {
      const data = await this._get(MeloloEndpoints.DIRECTORY_INFO, { book_id: String(bookId) });
      return this._ok(data?.data || data, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async videoDetail(seriesId, contentType = 0) {
    const receivedAt = Date.now();
    if (!seriesId) {
      return this._error({ status: 400, code: 'VALIDATION_ERROR', message: 'seriesId is required', target: 'seriesId' });
    }
    try {
      const data = await this._post(MeloloEndpoints.VIDEO_DETAIL, {
        series_id: String(seriesId),
        content_type: contentType
      });
      return this._ok(data?.data || data, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async multiVideoDetail(seriesIds, contentType = 0) {
    const receivedAt = Date.now();
    if (!Array.isArray(seriesIds) || seriesIds.length === 0) {
      return this._error({ status: 400, code: 'VALIDATION_ERROR', message: 'seriesIds array is required', target: 'seriesIds' });
    }
    try {
      const data = await this._post(MeloloEndpoints.MULTI_VIDEO_DETAIL, {
        series_id: String(seriesIds),
        content_type: contentType
      });
      return this._ok(data?.data || data, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }

  async getVideo(videoId, contentType = 0) {
    return this.videoModel(videoId, contentType);
  }

  async videoModel(videoId, contentType = 0) {
    const receivedAt = Date.now();
    if (!videoId) {
      return this._error({ status: 400, code: 'VALIDATION_ERROR', message: 'videoId is required', target: 'videoId' });
    }
    try {
      const data = await this._post(MeloloEndpoints.VIDEO_MODEL, {
        video_id: String(videoId),
        content_type: contentType
      });
      return this._ok(data?.data || data, { receivedAt });
    } catch (error) {
      return this._error({ status: 502, code: 'UPSTREAM_ERROR', message: error.message });
    }
  }
}

export default MeloloWrapper;
