#!/usr/bin/env node

import { glob, rm } from 'node:fs/promises';
import path from 'node:path';

const PATTERNS = ['**/.turbo', '**/node_modules', '**/dist', '**/build'];

const root = path.resolve(import.meta.dirname, '..');
const targets = [];

for await (const target of glob(PATTERNS, { cwd: root })) {
  targets.push(target);
}

for (const target of targets) {
  await rm(path.join(root, target), { recursive: true, force: true });
  console.log(target);
}

console.log(
  targets.length === 0
    ? 'Чисто: удалять нечего'
    : `Удалено: ${targets.length}. Дальше нужен pnpm install`,
);
