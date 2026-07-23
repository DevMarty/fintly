import globals from 'globals';

import { createTypeCheckedConfig } from './base.mjs';

/** @param {string} tsconfigRootDir */
export function createNodeAppConfig(tsconfigRootDir) {
  return createTypeCheckedConfig(tsconfigRootDir, [
    {
      files: ['**/*.ts'],
      languageOptions: {
        globals: globals.node,
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
    },
  ]);
}
