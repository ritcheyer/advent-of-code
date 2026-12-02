const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const prettierConfig = require('eslint-config-prettier/flat');

module.exports = defineConfig([
  expoConfig,
  prettierConfig,
  {
    // Unported legacy scripts and the gitignored local puzzle data are not linted
    ignores: ['dist/*', 'years/**/*.js', 'years/**/input.ts', 'years/**/example.ts'],
  },
]);
