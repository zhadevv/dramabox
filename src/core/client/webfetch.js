import * as cheerio from 'cheerio';
import { httpRequest } from './http.js';

export async function fetchBuildId(host, langPath, proxy, timeout, retries) {
  const html = await httpRequest(`${host}${langPath}/`, {
    proxy,
    timeout,
    retries
  });
  const match = html.body.match(/_next\/static\/([^/"']+)\/_buildManifest\.js/);
  return match ? match[1] : null;
}

export async function fetchNextJson({ host, langPath, buildId, segments = [], query = '', proxy, timeout, retries }) {
  const suffix = segments.length ? `/${segments.join('/')}` : '';
  let path = `/_next/data/${buildId}${langPath}${suffix}.json`;
  if (query) path += (path.includes('?') ? '&' : '?') + query;

  const fetchProps = async (p, deep = 0) => {
    const response = await httpRequest(`${host}${p}`, { proxy, timeout, retries });
    const json = JSON.parse(response.body);
    const props = json.pageProps || {};
    if (props.__N_REDIRECT && deep < 2) {
      const redir = props.__N_REDIRECT.replace(/^\/(en|in|th|vi|id|ja|ko|es|pt|fr|de|tr|pl|ar|tl)\/?/, '/');
      const segs = redir.split('/').filter(Boolean);
      const nextPath = `/_next/data/${buildId}${langPath}/${segs.join('/')}.json`;
      return fetchProps(nextPath, deep + 1);
    }
    return props;
  };

  return fetchProps(path);
}

export function parseNextData(html) {
  const $ = cheerio.load(html);
  const raw = $('#__NEXT_DATA__').text();
  if (!raw) return null;
  return JSON.parse(raw);
}

export function pagePropsFromHtml(html) {
  const next = parseNextData(html);
  return next?.props?.pageProps || null;
}
