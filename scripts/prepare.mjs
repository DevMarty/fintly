#!/usr/bin/env node

import { execSync } from 'node:child_process';

if (process.env.CI || process.env.DOCKER_BUILD) {
  console.log('Skipping Lefthook installation');
  process.exit(0);
}

execSync('pnpm lefthook install', {
  stdio: 'inherit',
});
