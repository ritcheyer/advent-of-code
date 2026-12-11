const js = require('@eslint/js');
const { defineConfig } = require('eslint/config');
const prettierConfig = require('eslint-config-prettier/flat');
const reactHooks = require('eslint-plugin-react-hooks');
const globals = require('globals');
const tseslint = require('typescript-eslint');

module.exports = defineConfig([
  js.configs.recommended,
  tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  prettierConfig,
  {
    // Unported legacy scripts and the gitignored local puzzle data are not linted
    ignores: ['dist/*', 'years/**/*.js', 'years/**/input.ts', 'years/**/example.ts'],
  },
  {
    // Config files are CommonJS and run in Node
    files: ['*.config.js'],
    languageOptions: { globals: globals.node },
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },
  {
    // The helper scripts run in Node
    files: ['scripts/**/*.mjs'],
    languageOptions: { globals: globals.node },
  },
  {
    // Puzzle code is exploratory: new days start as stubs with unused parameters, and work in progress leaves variables behind
    files: ['years/**/*.ts'],
    rules: {
      '@typescript-eslint/no-unused-vars': 'off',
      'prefer-const': 'off',
      'no-useless-assignment': 'off',
    },
  },
]);
