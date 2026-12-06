import { config } from '../config.js';
import { Cache } from '../cache.js';
import { httpJson } from '../client/http.js';
import { signRsa } from './sign.js';
import { buildDeviceProfile, localeForLanguage } from './device.js';
import { ZdError } from '../error.js';

const tokenCache = new Cache({ ttl: config.tokenCacheTTL });

export function getLocalTime() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const millis = String(now.getMilliseconds()).padStart(3, '0');
  const local = new Date(now.getTime() + 8 * 60 * 60000);
  return `${local.getUTCFullYear()}-${pad(local.getUTCMonth() + 1)}-${pad(local.getUTCDate())} ${pad(local.getUTCHours())}:${pad(local.getUTCMinutes())}:${pad(local.getUTCSeconds())}.${millis} +0800`;
}

function buildHeaders({ device, language, version, sn, tn = '' }) {
  const p = device.profile;
  return {
    'accept-encoding': 'gzip',
    'active-time': String(Math.floor(Math.random() * 60000)),
    afid: device.afid,
    'android-id': device.androidId,
    apn: p.apn,
    brand: p.brand,
    build: p.build,
    cid: p.cid,
    'content-type': 'application/json; charset=UTF-8',
    'country-code': p.countryCode,
    'current-language': language,
    'device-id': device.deviceId,
    'device-score': '55',
    host: 'sapi.dramaboxdb.com',
    ins: device.ins,
    instanceid: device.instanceId,
    is_emulator: '0',
    is_root: '1',
    is_vpn: '1',
    language,
    lat: '0',
    'local-time': getLocalTime(),
    locale: p.locale || localeForLanguage(language),
    mbid: p.mbid,
    mcc: p.mcc,
    mchid: p.mchid,
    md: p.md,
    mf: p.mf,
    nchid: p.nchid,
    ov: p.ov,
    'over-flow': 'new-fly',
    p: p.p,
    'package-name': 'com.storymatrix.drama',
    pline: p.pline,
    srn: p.srn,
    'store-source': 'store_google',
    'time-zone': '+0800',
    tn,
    tz: '-480',
    'user-agent': config.userAgent,
    userid: p.userid,
    version,
    vn: '5.2.1',
    sn
  };
}

async function bootstrapHost({ host, language, device, version, proxy, timeout }) {
  const timestamp = Date.now();
  const payload = { distinctId: null };
  const body = JSON.stringify(payload);
  const sn = signRsa(`timestamp=${timestamp}${body}${device.deviceId}${device.androidId}`);
  const headers = buildHeaders({ device, language, version, sn });
  const json = await httpJson(`${host}/drama-box/ap001/bootstrap?timestamp=${timestamp}`, {
    method: 'POST',
    headers: { ...headers, host: host.replace('https://', '') },
    body,
    proxy,
    timeout
  });
  const token = json?.data?.user?.token;
  if (!token) {
    throw new ZdError({ code: 'UPSTREAM_ERROR', message: 'Invalid bootstrap response: no token' });
  }
  return {
    token,
    expiry: Date.now() + 24 * 60 * 60 * 1000,
    deviceId: device.deviceId,
    androidId: device.androidId,
    instanceId: device.instanceId,
    afid: device.afid,
    ins: device.ins,
    host,
    source: 'manual'
  };
}

async function tokenGeneratorFallback({ language, device, proxy }) {
  const url = config.tokenFallbackUrl || config.tokenGeneratorUrl;
  if (!url) return null;
  const json = await httpJson(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      language,
      device: { ...device.profile, locale: device.profile.locale || localeForLanguage(language) },
      ...(proxy ? { proxy: { url: proxy } } : {})
    }),
    timeout: config.timeout
  });
  if (!json?.success || !json?.data?.token) {
    throw new ZdError({ code: 'UPSTREAM_ERROR', message: json?.message || 'zhadevv token generator fallback failed' });
  }
  return {
    token: json.data.token,
    expiry: json.data.expiry || Date.now() + 24 * 60 * 60 * 1000,
    deviceId: json.data.deviceId || device.deviceId,
    androidId: json.data.androidId || device.androidId,
    instanceId: json.data.instanceId || device.instanceId,
    afid: json.data.afid || device.afid,
    ins: json.data.ins || device.ins,
    host: config.baseUrl,
    source: 'zhadevv'
  };
}

export async function generateToken({ language = config.defaultLanguage, device: deviceInput = {}, proxy, force = false } = {}) {
  const cacheKey = tokenCache.key('token', language, JSON.stringify(deviceInput));
  if (!force) {
    const cached = tokenCache.get(cacheKey);
    if (cached && cached.expiry > Date.now()) {
      return cached;
    }
  }

  const device = buildDeviceProfile(deviceInput);
  if (!device.profile.locale) {
    device.profile.locale = localeForLanguage(language);
  }

  const hosts = [config.baseUrl, ...config.alternateBaseUrls];
  let lastError = null;
  for (const host of hosts) {
    try {
      const token = await bootstrapHost({ host, language, device, version: config.version, proxy, timeout: config.timeout });
      tokenCache.set(cacheKey, token, config.tokenCacheTTL);
      return token;
    } catch (error) {
      lastError = error;
    }
  }

  try {
    const fallback = await tokenGeneratorFallback({ language, device, proxy });
    if (fallback) {
      tokenCache.set(cacheKey, fallback, config.tokenCacheTTL);
      return fallback;
    }
  } catch (error) {
    lastError = error;
  }

  throw new ZdError({
    code: 'UPSTREAM_ERROR',
    message: `Token generation failed on all hosts: ${lastError?.message || 'unknown'}`
  });
}

export async function getToken(options = {}) {
  return generateToken(options);
}

export function clearTokenCache() {
  tokenCache.flush();
}
