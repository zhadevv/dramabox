# Instalasi

Persyaratan: Node.js >= 18.

## Library

```bash
npm install @zhadev/dramabox
```

## CLI (global)

```bash
npm i -g @zhadev/dramabox
zdb --version
```

## Pengembangan

```bash
git clone https://github.com/zhadevv/dramabox.git
cd dramabox
npm install
npm run build
npm test
npm run lint
```

## Skrip

| Skrip | Tujuan |
| --- | --- |
| `npm run build` | Build ESM/CJS/CLI + salin types |
| `npm run dev` | Dev watch |
| `npm test` | Vitest (unit + integration + e2e) |
| `npm run test:unit` | Hanya unit |
| `npm run test:integration` | Hanya integration |
| `npm run test:e2e` | E2E CLI live |
| `npm run lint` | ESLint |
| `npm run format` | Prettier |
