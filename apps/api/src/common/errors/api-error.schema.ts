import { z } from 'zod';

import type { ErrorCode } from './error-code.js';

const validationErrorSchema = z
  .object({
    error: z.object({
      code: z.literal('VALIDATION_ERROR'),
      message: z.string(),
      fieldErrors: z.record(z.string(), z.array(z.string())),
      formErrors: z.array(z.string()),
    }),
  })
  .meta({ id: 'ValidationError' });

const simpleErrorSchema = <C extends ErrorCode>(code: C) =>
  z.object({
    error: z.object({
      code: z.literal(code),
      message: z.string(),
    }),
  });

export type ValidationErrorResponse = z.infer<typeof validationErrorSchema>;
export type SimpleErrorResponse = z.infer<
  ReturnType<typeof simpleErrorSchema<Exclude<ErrorCode, 'VALIDATION_ERROR'>>>
>;
export type ApiErrorResponse = ValidationErrorResponse | SimpleErrorResponse;
export type FieldErrors = ValidationErrorResponse['error']['fieldErrors'];

const schemaCache = new Map<ErrorCode, z.ZodType>();

const toSchemaId = (code: ErrorCode) => {
  const name = code
    .toLowerCase()
    .split('_')
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join('');

  return code.endsWith('_ERROR') ? name : `${name}Error`;
};

export function errorSchema(code: ErrorCode): z.ZodType {
  const cached = schemaCache.get(code);

  if (cached) {
    return cached;
  }

  const schema = createErrorSchema(code);

  schemaCache.set(code, schema);

  return schema;
}

function createErrorSchema(code: ErrorCode): z.ZodType {
  switch (code) {
    case 'VALIDATION_ERROR':
      return validationErrorSchema;
    default:
      return simpleErrorSchema(code).meta({ id: toSchemaId(code) });
  }
}
