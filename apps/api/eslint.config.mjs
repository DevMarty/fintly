import { createNodeAppConfig } from '@fintly/eslint-config/node-app.mjs';

export default [
  { ignores: ['src/generated/**', 'prisma.config.ts'] },
  ...createNodeAppConfig(import.meta.dirname),
];
