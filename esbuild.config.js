import esbuild from 'esbuild';
import fs from 'node:fs';

fs.rmSync('dist', { recursive: true, force: true });
fs.mkdirSync('dist', { recursive: true });

const shared = {
  bundle: true,
  platform: 'node',
  target: 'es2022',
  minify: false,
  sourcemap: false,
  external: ['node-cache', 'undici', 'cheerio', 'https-proxy-agent', 'socks-proxy-agent']
};

async function build() {
  await esbuild.build({
    ...shared,
    entryPoints: ['src/index.js'],
    outfile: 'dist/index.mjs',
    format: 'esm'
  });

  await esbuild.build({
    ...shared,
    entryPoints: ['src/index.js'],
    outfile: 'dist/index.cjs',
    format: 'cjs'
  });

  await esbuild.build({
    ...shared,
    entryPoints: ['src/cli/run.js'],
    outfile: 'dist/cli.js',
    format: 'esm',
    banner: { js: '#!/usr/bin/env node' }
  });

  fs.chmodSync('dist/cli.js', 0o755);
  fs.copyFileSync('src/types/index.d.ts', 'dist/index.d.ts');
  console.log('build complete');
}

build().catch((error) => {
  console.error(error);
  process.exit(1);
});
