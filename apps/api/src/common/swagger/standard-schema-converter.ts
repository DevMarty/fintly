import type { StandardSchemaConverter } from '@nestjs/swagger';
import { z } from 'zod';

const ZOD_REF = '"#/definitions/';
const OPENAPI_REF = '"#/components/schemas/';

function toComponentRefs<T>(value: T): T {
  return JSON.parse(JSON.stringify(value).replaceAll(ZOD_REF, OPENAPI_REF)) as T;
}

export const standardSchemaConverter: StandardSchemaConverter = (schema, { schemaType }) => {
  const { definitions, ...jsonSchema } = z.toJSONSchema(schema as z.ZodType, {
    target: 'openapi-3.0',
    io: schemaType,
  }) as { definitions?: Record<string, unknown> };

  return {
    schema: toComponentRefs(jsonSchema),
    components: definitions ? toComponentRefs(definitions) : undefined,
  };
};
