export default [
  {
    ignores: ['dist/**', 'node_modules/**', 'assets/**', 'coverage/**']
  },
  {
    files: ['src/**/*.js', 'bin/**/*.js', 'tests/**/*.js', 'esbuild.config.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module'
    },
    rules: {
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      'no-undef': 'off'
    }
  }
];
