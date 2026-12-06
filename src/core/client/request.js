import { config } from '../config.js';
import { httpJson } from './http.js';
import { signRsa } from '../auth/sign.js';

function signForRequest({ timestamp, body, tokenData }) {
  const tn = `Bearer ${tokenData.token}`;
  const payload = `timestamp=${timestamp}${body}${tokenData.deviceId}${tokenData.androidId}${tn}`;
  return { sn: signRsa(payload), tn };
}

export async function sapiRequest(endpoint, payload = {}, { tokenData, language = config.defaultLanguage, proxy } = {}) {
  const timestamp = Date.now();
  const body = JSON.stringify(payload);
  const { sn, tn } = signForRequest({ timestamp, body, tokenData });
  const rawHost = tokenData.host || config.baseUrl;
  const host = /^https?:\/\//i.test(rawHost) ? rawHost : config.baseUrl;
  const headers = {
    'content-type': 'application/json; charset=UTF-8',
    'accept-encoding': 'gzip',
    'user-agent': config.userAgent,
    'device-id': tokenData.deviceId,
    'android-id': tokenData.androidId,
    instanceid: tokenData.instanceId,
    afid: tokenData.afid,
    ins: tokenData.ins,
    language,
    'current-language': language,
    locale: 'in_ID',
    userid: '359146421',
    version: config.version,
    vn: '5.2.1',
    tn,
    sn,
    host: host.replace('https://', '')
  };
  const json = await httpJson(`${host}${endpoint}?timestamp=${timestamp}`, {
    method: 'POST',
    headers,
    body,
    proxy,
    timeout: config.timeout
  });
  if (json && json.success === false) {
    const err = new Error(json.message || 'API request failed');
    err.code = json.code;
    throw err;
  }
  return json;
}

export async function webficRequest(endpoint, payload = {}, { method = 'POST', language = config.defaultLanguage, cookie = '' } = {}) {
  const headers = {
    'content-type': 'application/json',
    pline: 'DRAMABOX',
    language,
    ...(cookie ? { cookie } : {})
  };
  const json = await httpJson(`${config.webficUrl}${endpoint}`, {
    method,
    headers,
    body: method.toUpperCase() === 'GET' ? undefined : JSON.stringify(payload),
    timeout: config.timeout
  });
  return json;
}
