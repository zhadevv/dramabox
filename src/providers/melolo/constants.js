export const MELOLO_AID = '645713';
export const MELOLO_VERSION_CODE = '55619';
export const MELOLO_VERSION_NAME = '5.5.6';

export const MELOLO_SUPPORTED_LANGUAGES = [
  'en',
  'id',
  'es',
  'pt',
  'th',
  'vi',
  'ja',
  'ko',
  'zh',
  'ar',
  'tr',
  'fr',
  'de'
];

export const MELOLO_API_HOST = 'https://api31-normal-myb.tmtreader.com';
export const MELOLO_LOG_HOST = 'https://log.tmtreader.com';
export const MELOLO_PASSPORT_HOST = 'https://passport.tmtreader.com';

export const MELOLO_DEVICE_PROFILE = {
  params: {
    aid: MELOLO_AID,
    app_name: 'Melolo',
    version_code: MELOLO_VERSION_CODE,
    version_name: MELOLO_VERSION_NAME,
    device_platform: 'android',
    ssmix: 'a',
    language: 'en'
  },
  headers: {
    host: 'api31-normal-myb.tmtreader.com',
    accept: 'application/json; charset=utf-8,application/x-protobuf',
    'accept-encoding': 'gzip, deflate',
    'age-range': '2',
    'passport-sdk-version': '50357',
    'user-agent':
      'com.worldance.drama/50819 (Linux; U; Android 16; en; sdk_gphone64_arm64; Build/BE2A.250530.026.F3; Cronet/TTNetVersion:8f366453 2024-12-24 QuicVersion:ef6c341e 2024-11-14)',
    'x-common-params-v2':
      'iid=7582059766660351752&device_id=7582058219984668168&ac=wifi&channel=gp&aid=' +
      MELOLO_AID +
      '&app_name=Melolo&version_code=50819&version_name=5.0.8&device_platform=android&ssmix=a&device_type=sdk_gphone64_arm64&device_brand=google&language=en&os_api=36&os_version=16&openudid=59d32b94ddbb5d04&manifest_version_code=50819&resolution=1080*2292&dpi=320&update_version_code=50819&cdid=b98ed372-b4d5-4392-bb4a-075eb26914ed',
    'x-ss-dp': MELOLO_AID,
    'x-xs-from-web': 'false',
    cookie:
      'install_id=7582059766660351752; ttreq=1$29e601ce77dc82162406c6d5de09b944321983fe; odin_tt=44d85a54f262e35b427efbb16d45b30a754c14933b53dcf7630ad2597ac3f9ab1c33fe96dcd7d29a55a8370767134d2be86da6b83a454ce9b8717daa5bd48b9e38ece52522f8bc92e754bb83958518cf; msToken=CrspTWZz7D3RBFtDhtyAUTAlafkVu94O-m3acfNczOJOkec8Rl7gENqWQaDlc8gQVPrFpD2QNy4xspgy0ffdd4Y6Ahfg9mdZCRBAZpmcSrs='
  }
};
