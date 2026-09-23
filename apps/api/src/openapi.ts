import { writeFile } from 'node:fs/promises';

import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module.js';
import { buildOpenApiDocument } from './common/swagger/setup-swagger.js';
import { configureApp } from './configure-app.js';
import './config/env.js';

const OUTPUT = 'openapi.json';

async function exportDocument() {
  const app = configureApp(await NestFactory.create(AppModule, { logger: false }));

  await app.init();
  await writeFile(OUTPUT, `${JSON.stringify(buildOpenApiDocument(app), null, 2)}\n`);
  await app.close();

  console.log(`Документ записан в ${OUTPUT}`);
}

void exportDocument();
