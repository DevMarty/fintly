import eslint from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';

import { ignores } from './base.mjs';

const rootIgnores = [...ignores, 'apps/**', 'packages/**'];

export default tseslint.config(
  { ignores: rootIgnores },
  {
    files: ['scripts/**/*.{js,mjs,cjs}', '*.{js,mjs,cjs}'],
    ...eslint.configs.recommended,
    languageOptions: {
      globals: globals.node,
      ecmaVersion: 'latest',
      sourceType: 'module',
    },
  },
);
