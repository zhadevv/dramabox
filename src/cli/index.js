import { parseArgs, flagInt } from './parsers/args.js';
import { printResult } from './ui/print.js';
import { banner, color } from './ui/table.js';
import { registry } from '../providers/registry.js';
import { config } from '../core/config.js';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const pkg = require('../../package.json');

const COMMANDS = {
  web: {
    dramabox: {
      'lang-list': ['langList', 0],
      home: ['home', 0],
      channel: ['channel', 1, 'page'],
      'channel-list': ['channelList', 0],
      genre: ['genre', 1, 'page'],
      'genre-list': ['genreList', 0],
      search: ['search', 1, 'page'],
      cast: ['cast', 1, 'page'],
      info: ['info', 1],
      stream: ['stream', 2]
    },
    webfic: {
      'lang-list': ['langList', 0],
      home: ['home', 0],
      channel: ['channel', 0, 'page'],
      'genre-list': ['genreList', 0],
      genre: ['genre', 1, 'page'],
      search: ['search', 1, 'page'],
      info: ['info', 1],
      'chapter-list': ['chapterList', 1, 'page'],
      stream: ['stream', 2]
    }
  },
  api: {
    dramabox: {
      ping: ['ping', 0],
      'get-token': ['getToken', 0],
      login: ['login', 0],
      register: ['register', 0],
      config: ['getConfig', 0],
      'cache-stats': ['getCacheStats', 0],
      'clear-cache': ['clearCache', 0],
      latest: ['getLatest', 0, 'page'],
      trending: ['getTrending', 0],
      homepage: ['getHomepage', 0],
      'for-you': ['getForYou', 0, 'page'],
      recommended: ['getRecommendedBooks', 0],
      random: ['getRandomDrama', 0],
      'coming-soon': ['getComingSoon', 0],
      'popular-search': ['getPopularSearch', 0],
      vip: ['getVip', 0],
      list: ['getDramaList', 0, 'page'],
      categories: ['getCategories', 0, 'page'],
      category: ['getBooksByCategory', 1, 'page'],
      'dub-indo': ['getDubIndo', 0, 'page'],
      detail: ['getDramaDetail', 1],
      'detail-v2': ['getDramaDetailV2', 1],
      related: ['getRelatedDramas', 1],
      chapters: ['getChapters', 1],
      episode: ['getEpisodeDetails', 2],
      'stream-url': ['getStreamUrl', 2],
      'batch-download': ['batchDownload', 1],
      'search-index': ['searchDramaIndex', 0],
      search: ['searchDrama', 1, 'page'],
      suggest: ['suggestSearch', 1],
      'advanced-search': ['advancedSearch', 0]
    },
    webfic: {
      ping: ['ping', 0],
      login: ['login', 0],
      register: ['register', 0],
      categories: ['getCategories', 0, 'page'],
      category: ['getBooksByCategory', 1, 'page'],
      'detail-v2': ['getDramaDetailV2', 1],
      'search-index': ['searchDramaIndex', 0]
    },
    melolo: {
      ping: ['ping', 0],
      categories: ['categories', 0],
      search: ['search', 1],
      suggest: ['suggest', 1],
      detail: ['bookDetail', 1],
      directory: ['directory', 1],
      'video-detail': ['videoDetail', 1],
      'multi-video-detail': ['multiVideoDetail', 1],
      'video-model': ['videoModel', 1]
    }
  }
};

function buildProvider(mode, providerId, flags) {
  const key = mode === 'web' ? 'scraper' : 'wrapper';
  const Provider = registry[providerId]?.[key];
  if (!Provider) return null;
  return new Provider({
    language: flags.lang || flags.l || config.defaultLanguage,
    proxy: flags.proxy || flags.p || undefined,
    cookie: flags.cookie,
    timeout: flagInt(flags, 'timeout', config.timeout),
    verbose: Boolean(flags.verbose || flags.v)
  });
}

async function runCommand(mode, providerId, command, flags, args) {
  const table = COMMANDS[mode]?.[providerId];
  const spec = table?.[command];
  if (!spec) {
    return { success: false, error: { code: 'NOT_FOUND', message: `Unknown command '${command}' for ${mode} ${providerId}` } };
  }
  const [method, minArgs, pageFlag] = spec;
  const instance = buildProvider(mode, providerId, flags);
  const callArgs = [];
  for (let i = 0; i < minArgs; i++) {
    callArgs.push(args[i]);
  }
  if (pageFlag) {
    callArgs.push(flagInt(flags, pageFlag, 1));
  }
  const result = await instance[method](...callArgs);
  return result;
}

export async function main(argv) {
  const { positional, flags } = parseArgs(argv);

  if (flags.version || flags.V) {
    process.stdout.write(`${pkg.version}\n`);
    return;
  }
  if (flags.help || flags.h) {
    printHelp();
    return;
  }
  if (positional[0] === 'list') {
    process.stdout.write(JSON.stringify({ providers: listProvidersShape() }, null, 2) + '\n');
    return;
  }
  if (positional[0] === 'doctor') {
    process.stdout.write(JSON.stringify({
      node: process.version,
      providers: listProvidersShape(),
      defaultLanguage: config.defaultLanguage,
      proxy: config.proxy || null,
      tokenFallback: config.tokenFallbackUrl || config.tokenGeneratorUrl || null
    }, null, 2) + '\n');
    return;
  }

  const mode = positional[0];
  const provider = positional[1];
  const command = positional[2];
  if (!COMMANDS[mode] || !COMMANDS[mode][provider]) {
    process.stderr.write(color(`Invalid: zdb <web|api> <provider> <command> — providers: ${Object.keys(registry).join(', ')}\n`, 'red') + '\n');
    printHelp();
    process.exitCode = 1;
    return;
  }
  const args = positional.slice(3);
  const result = await runCommand(mode, provider, command, flags, args);
  printResult(result, { flags, argv });
}

function listProvidersShape() {
  return Object.entries(registry).map(([id, p]) => ({ id, modes: Object.keys(p) }));
}

function printHelp() {
  const text = [
    banner(pkg.version),
    '',
    'Usage:',
    '  zdb <mode> <provider> <command> [args] [flags]',
    '  zdb --version | --help | list | doctor',
    '',
    'Modes & providers:',
    '  web dramabox  (home, channel, genre, search, cast, info, stream, lang-list, channel-list, genre-list)',
    '  web webfic    (home, channel, genre, search, info, chapter-list, stream, lang-list, genre-list)',
    '  api dramabox  (ping, get-token, login, register, latest, trending, homepage, detail, chapters, search, ...)',
    '  api webfic    (ping, categories, category, detail-v2, search-index, login, register)',
    '',
    'Common flags:',
    '  --lang=<code>  --json  --dumb-json  --save=<path>',
    '  --timeout=<ms> --retry=<n> --proxy=<url> --cookie=<str>',
    '  --page=<n> --page-size=<n> --limit=<n> --quiet --verbose --no-color'
  ];
  process.stdout.write(text.join('\n') + '\n');
}
