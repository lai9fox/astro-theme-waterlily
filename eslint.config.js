// eslint.config.js
import { defineConfig } from 'eslint/config';
import configs from '@lai9fox/eslint-config';
import globals from 'globals';

export default defineConfig([
  {
    files: ['**/*.{js,mjs,jsx,vue}'],
    extends: [configs.jsVueConfig],
    languageOptions: {
      // 按情况选择
      globals: { ...globals.node, ...globals.browser },
    },
  },
]);
