import { DramaboxScraper, DramaboxWrapper, WebficScraper, WebficWrapper, MeloloWrapper } from '../src/index.js';

const CONFIG = { language: 'in', timeout: 15000, maxRetries: 0, verbose: false };
const results = [];

async function test(name, fn) {
  const t0 = Date.now();
  try {
    const r = await fn();
    const ms = Date.now() - t0;
    const ok = r?.success === true;
    const summary = ok ? summarize(r.data) : `msg=${r?.message || r?.error?.message || '?'}`;
    const waf = !ok && /403|Access Denied|access denied/i.test(r?.message || r?.error?.message || '');
    results.push({ name, ok, waf, ms, summary });
    console.log(`${ok ? 'PASS' : waf ? 'WAF' : 'FAIL'} ${String(ms).padStart(6)}ms  ${name.padEnd(44)} ${summary}`);
  } catch (e) {
    const waf = /403|Access Denied|access denied/i.test(e.message || '');
    results.push({ name, ok: false, waf, ms: Date.now() - t0, summary: `THROW ${e.message.slice(0, 80)}` });
    console.log(`${waf ? 'WAF' : 'FAIL'} ${String(Date.now() - t0).padStart(6)}ms  ${name.padEnd(44)} THROW ${e.message.slice(0, 80)}`);
  }
}

function summarize(d) {
  if (d === null || d === undefined) return String(d);
  if (Array.isArray(d)) return `Array(${d.length})`;
  if (typeof d === 'object') {
    if (d.results) return `results(${d.results.length})`;
    if (d.items) return `items(${d.items.length})`;
    if (d.book) return `book(${d.book.length})`;
    if (d.books) return `books(${d.books.length})`;
    if (d.chapters) return `chapters(${d.chapters.length})`;
    if (d.episodes) return `episodes(${d.episodes.length})`;
    if (d.detail) return 'detail';
    if (d.info) return 'info';
    const keys = Object.keys(d).slice(0, 6);
    return `{${keys.join(',')}}`;
  }
  return String(d).slice(0, 40);
}

const db = new DramaboxWrapper(CONFIG);
const wsc = new DramaboxScraper(CONFIG);
const wf = new WebficScraper(CONFIG);
const ww = new WebficWrapper(CONFIG);
const ml = new MeloloWrapper({ language: 'en', timeout: 15000 });

console.log('=== DramaboxWrapper ===');
await test('getToken', () => db.getToken());
await test('ping', () => db.ping());
await test('getLatest(1)', () => db.getLatest(1));
await test('getTrending', () => db.getTrending());
await test('getHomepage', () => db.getHomepage());
await test('getForYou(1)', () => db.getForYou(1));
await test('getRecommendedBooks', () => db.getRecommendedBooks());
await test('getRandomDrama', () => db.getRandomDrama());
await test('getComingSoon', () => db.getComingSoon());
await test('getPopularSearch', () => db.getPopularSearch());
await test('getVip', () => db.getVip());
await test('getDramaList(1,10)', () => db.getDramaList(1, 10));
await test('getCategories', () => db.getCategories());
await test('getBooksByCategory(449)', () => db.getBooksByCategory(449));
await test('getDubIndo', () => db.getDubIndo());
await test('getDramaDetail(41000109100)', () => db.getDramaDetail('41000109100'));
await test('getDramaDetailV2(41000109100)', () => db.getDramaDetailV2('41000109100'));
await test('getRelatedDramas(41000109100)', () => db.getRelatedDramas('41000109100'));
await test('getChapters(41000109100)', () => db.getChapters('41000109100'));
await test('getEpisodeDetails(41000109100,1)', () => db.getEpisodeDetails('41000109100', 1));
await test('getStreamUrl(41000109100,1)', () => db.getStreamUrl('41000109100', 1));
await test('getStreamUrl(41000109100,1,720)', () => db.getStreamUrl('41000109100', 1, 720));
await test('searchDramaIndex', () => db.searchDramaIndex());
await test('searchDrama("cinta")', () => db.searchDrama('cinta'));
await test('suggestSearch("cinta")', () => db.suggestSearch('cinta'));
await test('advancedSearch("cinta")', () => db.advancedSearch('cinta'));
await test('login({})', () => db.login({}));
await test('register({})', () => db.register({}));
await test('getConfig', () => db.getConfig());
await test('getCacheStats', () => db.getCacheStats());
await test('clearCache', () => db.clearCache());

console.log('\n=== DramaboxScraper ===');
await test('langList', () => wsc.langList());
await test('home', () => wsc.home('in'));
await test('genreList', () => wsc.genreList('in'));
await test('genre(0,1)', () => wsc.genre(0, 1, 'in'));
await test('channel(must-sees)', () => wsc.channel('must-sees', 1, 'in'));
await test('channelList', () => wsc.channelList('in'));
await test('search("cinta")', () => wsc.search('cinta', 1, 'in'));
await test('cast(20835)', () => wsc.cast(20835, 1, 'in'));
await test('info(41000109100)', () => wsc.info('41000109100', 'in'));
await test('stream(41000109100,1)', () => wsc.stream('41000109100', 1, 'in'));

console.log('\n=== WebficScraper ===');
await test('langList', () => wf.langList());
await test('home', () => wf.home('in'));
await test('channel', () => wf.channel('in'));
await test('genreList', () => wf.genreList('in'));
await test('genre(99,1)', () => wf.genre(99, 1, 'in'));
await test('search("istriku")', () => wf.search('istriku', 1, 'in'));
await test('info(21000206426)', () => wf.info('21000206426', 'in'));
await test('chapterList(21000205228)', () => wf.chapterList('21000205228', 1, 'in'));
await test('stream(21000205228,10)', () => wf.stream('21000205228', 10, 'in'));

console.log('\n=== WebficWrapper ===');
await test('ping', () => ww.ping());
await test('getCategories', () => ww.getCategories());
await test('getBooksByCategory(449)', () => ww.getBooksByCategory(449));
await test('searchDramaIndex', () => ww.searchDramaIndex());
await test('getDramaDetailV2(21000206426)', () => ww.getDramaDetailV2('21000206426'));
await test('login({})', () => ww.login({}));
await test('register({})', () => ww.register({}));
await test('request(search/index)', () => ww.request('/webfic/book/search/index', { language: 'in', compliance: 0 }));

console.log('\n=== MeloloWrapper ===');
await test('langList', () => ml.langList());
await test('ping', () => ml.ping());
await test('categories', () => ml.categories());
await test('search("love")', () => ml.search('love', { limit: 5 }));
await test('suggest("love")', () => ml.suggest('love'));
await test('bookDetail(1)', () => ml.bookDetail('1'));
await test('directory(1)', () => ml.directory('1'));
await test('videoDetail(7498275267933113345)', () => ml.videoDetail('7498275267933113345'));
await test('multiVideoDetail([7498275267933113345])', () => ml.multiVideoDetail(['7498275267933113345']));
await test('videoModel(1)', () => ml.videoModel('1'));

const fails = results.filter((r) => !r.ok);
const bugFails = fails.filter((r) => !r.waf);
const wafFails = fails.filter((r) => r.waf);
console.log(`\n=== RINGKASAN: ${results.length} diuji, ${fails.length} gagal (${bugFails.length} bug, ${wafFails.length} WAF block) ===`);
for (const f of bugFails) console.log(`  [BUG] ${f.name}: ${f.summary}`);
for (const f of wafFails) console.log(`  [WAF] ${f.name}: ${f.summary}`);
