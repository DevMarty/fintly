import 'dotenv/config';

import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module.js';
import { setupSwagger } from './common/swagger/setup-swagger.js';
import { configureApp } from './configure-app.js';
import { env } from './config/env.js';

async function bootstrap() {
  const app = configureApp(await NestFactory.create(AppModule));

  app.enableShutdownHooks();
  setupSwagger(app);

  await app.listen(env.PORT);
}

void bootstrap();
