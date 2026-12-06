# Installation

Requirements: Node.js >= 18.

## Library

```bash
npm install @zhadev/dramabox
```

## CLI (global)

```bash
npm i -g @zhadev/dramabox
zdb --version
```

## Development

```bash
git clone https://github.com/zhadevv/dramabox.git
cd dramabox
npm install
npm run build
npm test
npm run lint
```

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run build` | Build ESM/CJS/CLI + copy types |
| `npm run dev` | Dev watch |
| `npm test` | Vitest (unit + integration + e2e) |
| `npm run test:unit` | Unit only |
| `npm run test:integration` | Integration only |
| `npm run test:e2e` | E2E CLI live |
| `npm run lint` | ESLint |
| `npm run format` | Prettier |
