import { createNodeAppConfig } from '@fintly/eslint-config/node-app.mjs';

export default [{ ignores: ['src/generated/**'] }, ...createNodeAppConfig(import.meta.dirname)];
