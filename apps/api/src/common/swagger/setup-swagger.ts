import type { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

import { standardSchemaConverter } from './standard-schema-converter.js';

const lowerFirst = (value: string) => value[0].toLowerCase() + value.slice(1);
const upperFirst = (value: string) => value[0].toUpperCase() + value.slice(1);

const operationIdFactory = (controllerKey: string, methodKey: string) =>
  `${lowerFirst(controllerKey.replace(/Controller$/, ''))}${upperFirst(methodKey)}`;

export function buildOpenApiDocument(app: INestApplication) {
  const config = new DocumentBuilder()
    .setTitle('Fintly API')
    .setDescription('Учёт личных финансов: счета, операции, чеки, справочники')
    .setVersion('1.0.0')
    .build();

  return SwaggerModule.createDocument(app, config, {
    standardSchemaConverter,
    operationIdFactory,
  });
}

export function setupSwagger(app: INestApplication) {
  SwaggerModule.setup('docs', app, buildOpenApiDocument(app), {
    jsonDocumentUrl: 'docs/openapi.json',
  });
}
