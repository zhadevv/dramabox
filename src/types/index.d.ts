declare module '@zhadev/dramabox' {
  export interface ApiResponse<T = any> {
    success: boolean;
    status: number;
    author: 'zhadevv';
    data: T | null;
    error: ApiError | null;
    meta: Meta;
  }

  export interface ApiError {
    code: string;
    message: string;
    target: string | null;
    details: unknown[];
    traceId: string;
    githubIssue: string;
  }

  export interface Meta {
    msg: string | null;
    requestId: string;
    timing: { receivedAt: string; processedAt: string; durationMs: number };
    cache: { hit: boolean; ttlSeconds: number; etag: string | null };
    pagination: Pagination;
    changelog: string;
  }

  export type Pagination =
    | { type: 'none' }
    | {
        type: 'offset';
        page: number;
        perPage: number;
        pageSize: number;
        limit: number;
        totalItems: number;
        totalPages: number;
        offset: number;
        hasNext: boolean;
        hasPrev: boolean;
        nextPage: number | null;
        prevPage: number | null;
      }
    | { type: 'cursor'; limit: number; perPage: number; pageSize: number; nextCursor: string | null; prevCursor: string | null; hasMore: boolean };

  export interface ProviderOptions {
    language?: string;
    cookie?: string;
    proxy?: string;
    timeout?: number;
    verbose?: boolean;
    cacheTTL?: number;
    host?: string;
  }

  export class DramaboxScraper {
    constructor(options?: ProviderOptions);
    langList(): Promise<ApiResponse<string[]>>;
    home(lang?: string): Promise<ApiResponse<any>>;
    genreList(lang?: string): Promise<ApiResponse<any[]>>;
    genre(genreId?: number, pageNo?: number, lang?: string): Promise<ApiResponse<any>>;
    channel(slug: string, pageNo?: number, lang?: string): Promise<ApiResponse<any>>;
    channelList(lang?: string): Promise<ApiResponse<any[]>>;
    search(keyword: string, pageNo?: number, lang?: string): Promise<ApiResponse<any>>;
    cast(castId: number | string, pageNo?: number, lang?: string): Promise<ApiResponse<any>>;
    info(bookId: string | number, lang?: string): Promise<ApiResponse<any>>;
    stream(bookId: string | number, epNum: number, lang?: string): Promise<ApiResponse<any>>;
  }

  export class WebficScraper {
    constructor(options?: ProviderOptions);
    langList(): Promise<ApiResponse<string[]>>;
    home(lang?: string): Promise<ApiResponse<any>>;
    channel(lang?: string): Promise<ApiResponse<any>>;
    genreList(lang?: string): Promise<ApiResponse<any[]>>;
    genre(genreId?: number, pageNo?: number, lang?: string): Promise<ApiResponse<any>>;
    search(keyword: string, pageNo?: number, lang?: string): Promise<ApiResponse<any>>;
    info(bookId: string | number, lang?: string): Promise<ApiResponse<any>>;
    chapterList(bookId: string | number, pageNo?: number, lang?: string): Promise<ApiResponse<any>>;
    stream(bookId: string | number, chapterNum: number | string, lang?: string): Promise<ApiResponse<any>>;
  }

  export class DramaboxWrapper {
    constructor(options?: ProviderOptions);
    getToken(): Promise<ApiResponse<any>>;
    ping(): Promise<ApiResponse<any>>;
    getLatest(pageNo?: number): Promise<ApiResponse<any>>;
    getVip(): Promise<ApiResponse<any>>;
    getTrending(): Promise<ApiResponse<any>>;
    getHomepage(): Promise<ApiResponse<any>>;
    getForYou(pageNo?: number): Promise<ApiResponse<any>>;
    getRecommendedBooks(): Promise<ApiResponse<any>>;
    getRandomDrama(): Promise<ApiResponse<any>>;
    getComingSoon(): Promise<ApiResponse<any>>;
    getPopularSearch(): Promise<ApiResponse<any>>;
    getDramaList(pageNo?: number, pageSize?: number): Promise<ApiResponse<any>>;
    getCategories(pageNo?: number, pageSize?: number): Promise<ApiResponse<any>>;
    getBooksByCategory(typeTwoId?: number, pageNo?: number, pageSize?: number): Promise<ApiResponse<any>>;
    getDubIndo(classify?: string, page?: number, pageSize?: number): Promise<ApiResponse<any>>;
    getDramaDetail(bookId: string | number): Promise<ApiResponse<any>>;
    getDramaDetailV2(bookId: string | number): Promise<ApiResponse<any>>;
    getRelatedDramas(bookId: string | number): Promise<ApiResponse<any>>;
    getChapters(bookId: string | number): Promise<ApiResponse<any>>;
    getEpisodeDetails(bookId: string | number, episodeIndex: number | string): Promise<ApiResponse<any>>;
    getStreamUrl(bookId: string | number, episode: number | string, quality?: number | string): Promise<ApiResponse<any>>;
    batchDownload(bookId: string | number, options?: { quality?: number | string }): Promise<ApiResponse<any>>;
    searchDramaIndex(): Promise<ApiResponse<any>>;
    searchDrama(keyword: string, pageNo?: number, pageSize?: number): Promise<ApiResponse<any>>;
    suggestSearch(keyword: string): Promise<ApiResponse<any>>;
    advancedSearch(keyword?: string, filters?: object): Promise<ApiResponse<any>>;
    decryptUrlVideo(url: string, options?: { outFile?: string }): Promise<ApiResponse<any>>;
    login(credentials?: object): Promise<ApiResponse<any>>;
    register(payload?: object): Promise<ApiResponse<any>>;
    getConfig(): Promise<ApiResponse<any>>;
    clearCache(): ApiResponse;
    getCacheStats(): ApiResponse;
  }

  export class WebficWrapper {
    constructor(options?: ProviderOptions);
    ping(): Promise<ApiResponse<any>>;
    getCategories(pageNo?: number, pageSize?: number): Promise<ApiResponse<any>>;
    getBooksByCategory(typeTwoId?: number, pageNo?: number, pageSize?: number): Promise<ApiResponse<any>>;
    searchDramaIndex(): Promise<ApiResponse<any>>;
    getDramaDetailV2(bookId: string): Promise<ApiResponse<any>>;
    stream(bookId: string | number, chapterId: number | string, lang?: string): Promise<ApiResponse<any>>;
    login(credentials?: object): Promise<ApiResponse<any>>;
    register(payload?: object): Promise<ApiResponse<any>>;
  }

  export class MeloloWrapper {
    constructor(options?: ProviderOptions & { headers?: Record<string, any> });
    langList(): Promise<ApiResponse<string[]>>;
    ping(): Promise<ApiResponse<any>>;
    categories(): Promise<ApiResponse<any>>;
    search(query: string, options?: { offset?: number; limit?: number }): Promise<ApiResponse<any>>;
    suggest(keyword: string): Promise<ApiResponse<any>>;
    bookDetail(bookId: string | number): Promise<ApiResponse<any>>;
    directory(bookId: string | number): Promise<ApiResponse<any>>;
    videoDetail(seriesId: string | number, contentType?: number): Promise<ApiResponse<any>>;
    multiVideoDetail(seriesIds: Array<string | number>, contentType?: number): Promise<ApiResponse<any>>;
    videoModel(videoId: string | number, contentType?: number): Promise<ApiResponse<any>>;
    getVideo(videoId: string | number, contentType?: number): Promise<ApiResponse<any>>;
  }

  export class Dramabox {
    constructor(options?: ProviderOptions);
    scraper: DramaboxScraper;
    wrapper: DramaboxWrapper;
    webficScraper: WebficScraper;
    webficWrapper: WebficWrapper;
    getConfig(): Record<string, any>;
    updateConfig(patch: Record<string, any>): void;
  }

  export class Downloader {
    constructor(options: { url: string; dest: string; chunkSize?: number; proxy?: string; timeout?: number });
    download(options?: { onProgress?: (p: { received: number; total: number }) => void; signal?: AbortSignal }): Promise<{ saved: string; bytes: number; resumed: boolean; complete: boolean }>;
  }

  export const config: Record<string, any>;
  export function getConfig(): Record<string, any>;
  export function updateConfig(patch: Record<string, any>): void;
  export const registry: Record<string, { scraper: any; wrapper: any }>;
  export function listProviders(): Array<{ id: string; modes: string[] }>;
}

export = Dramabox;
