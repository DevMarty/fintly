import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';

export const ignores = [
  '**/dist/**',
  '**/node_modules/**',
  '**/coverage/**',
  '**/.vite/**',
  '**/node_modules/.tmp/**',
  '**/.venv/**',
  '**/eslint.config.mjs',
  '**/migrations/**',
  '**/public/**',
];

export const sharedTypeScriptRules = {
  '@typescript-eslint/no-explicit-any': 'error',
  '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
};

/** @param {string} tsconfigRootDir @param {import('typescript-eslint').InfiniteDepthConfigWithExtends[]} extraConfigs */
export function createTypeCheckedConfig(tsconfigRootDir, extraConfigs = []) {
  return tseslint.config(
    { ignores },
    eslint.configs.recommended,
    ...tseslint.configs.recommendedTypeChecked,
    {
      languageOptions: {
        parserOptions: {
          projectService: true,
          tsconfigRootDir,
        },
      },
      rules: sharedTypeScriptRules,
    },
    ...extraConfigs,
  );
}
