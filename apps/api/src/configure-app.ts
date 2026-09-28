import { VersioningType, type INestApplication } from '@nestjs/common';
import { z } from 'zod';

import { requireJsonBody } from './common/http/require-json-body.middleware.js';
import { SchemaValidationPipe } from './common/validation/schema-validation.pipe.js';

export function configureApp(app: INestApplication) {
  z.config(z.locales.ru());

  app.use(requireJsonBody);
  app.setGlobalPrefix('api', { exclude: ['health'] });
  app.enableVersioning({ type: VersioningType.URI, defaultVersion: '1' });
  app.useGlobalPipes(new SchemaValidationPipe());

  return app;
}
