import { defineConfig } from 'eslint/config';
import vue from 'eslint-plugin-vue';
import vueParser from 'vue-eslint-parser';
import tseslint from 'typescript-eslint';

import baseConfig from './index.js';

export default defineConfig(...baseConfig, {
  name: 'vue:rules',
  files: ['**/*.vue'],
  languageOptions: {
    parser: vueParser,
    parserOptions: {
      parser: tseslint.parser,
      ecmaVersion: 'latest',
      sourceType: 'module',
    },
  },
  plugins: {
    vue,
  },
  rules: {
    ...vue.configs['flat/recommended'].rules,
    'vue/multi-word-component-names': 'off',
    'vue/require-default-prop': 'off',
    'vue/no-v-html': 'warn',
  },
});
