import { randomBytes, randomUUID } from 'node:crypto';

const LOCALE_BY_LANG = {
  en: 'en_US',
  in: 'in_ID',
  th: 'th_TH',
  vi: 'vi_VN',
  tl: 'tl_PH',
  ja: 'ja_JP',
  ko: 'ko_KR',
  zh: 'zh_CN',
  zhHans: 'zh_CN',
  es: 'es_ES',
  pt: 'pt_BR',
  fr: 'fr_FR',
  de: 'de_DE',
  ar: 'ar_SA',
  tr: 'tr_TR',
  pl: 'pl_PL',
  it: 'it_IT'
};

export function localeForLanguage(language) {
  return LOCALE_BY_LANG[language] || 'en_US';
}

const ANDROID = {
  type: 'android',
  brand: 'Xiaomi',
  md: 'V2309A',
  mf: 'VIVO',
  ov: '9',
  srn: '900x1600',
  build: 'Build/QQ3A.200805.001',
  pline: 'ANDROID',
  apn: '0',
  cid: 'DAUAG1064236',
  countryCode: 'ID',
  mcc: '510',
  mchid: 'DAUAG1050238',
  mbid: '60000000000',
  nchid: 'DRA1000000',
  p: '51',
  userid: '359146421'
};

const IOS = {
  type: 'ios',
  brand: 'Apple',
  md: 'iPhone 15 Pro',
  mf: 'Apple',
  ov: '17',
  srn: '1179x2556',
  build: 'Build/21A5319c',
  pline: 'IPHONE',
  apn: '2',
  cid: 'DAUAG1064236',
  countryCode: 'ID',
  mcc: '510',
  mchid: 'DAUAG1050238',
  mbid: '60000000000',
  nchid: 'DRA1000000',
  p: '51',
  userid: '359146421'
};

export function buildDeviceProfile(overrides = {}) {
  const type = overrides.type === 'ios' ? 'ios' : 'android';
  const defaults = type === 'ios' ? IOS : ANDROID;
  const profile = { ...defaults, ...(overrides || {}), type };
  const timestamp = Date.now();
  return {
    deviceId: randomUUID(),
    androidId: `00000000${randomBytes(8).toString('hex')}00000000`,
    instanceId: randomBytes(16).toString('hex'),
    afid: `${timestamp}-${Math.floor(Math.random() * 9999999999999999)}`,
    ins: String(timestamp),
    profile
  };
}
