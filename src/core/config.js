export const config = {
  baseUrl: 'https://sapi.dramaboxdb.com',
  alternateBaseUrls: [
    'https://sapi.dramaboxapp.com',
    'https://sapih3.dramaboxdb.com',
    'https://sapih3.dramaboxvideo.com'
  ],
  webficUrl: 'https://www.webfic.com',
  dramaboxWebUrl: 'https://www.dramaboxdb.com',
  tokenFallbackUrl: 'https://zhadev-generator.vercel.app/api/dramabox/generate-token',
  tokenGeneratorUrl: 'https://zhadev-generator.vercel.app/api/dramabox/generate-token',
  proxy: '',
  defaultLanguage: 'in',
  version: '521',
  userAgent: 'okhttp/4.10.0',
  timeout: 20000,
  maxRetries: 2,
  cacheTTL: 300,
  tokenCacheTTL: 3600,
  requestDelay: 200,
  downloadDir: './downloads',
  downloadConcurrency: 3,
  chunkSize: 1048576
};

export function getConfig() {
  return { ...config };
}

export function updateConfig(patch) {
  Object.assign(config, patch);
}
