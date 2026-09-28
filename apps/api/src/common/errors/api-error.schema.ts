import { z } from 'zod';

import { ERROR_STATUS_BY_REASON, type ErrorReason, type ErrorStatusOf } from './error-reason.js';

const fieldViolationSchema = z
  .object({
    field: z.string().optional().meta({ example: 'name' }),
    description: z.string(),
  })
  .meta({ id: 'FieldViolation' });

export type FieldViolation = z.infer<typeof fieldViolationSchema>;

export type ApiError<R extends ErrorReason = ErrorReason> = {
  error: {
    status: ErrorStatusOf<R>;
    reason: R;
    message: string;
    fieldViolations?: FieldViolation[];
  };
};

const schemaCache = new Map<ErrorReason, z.ZodType>();

const toSchemaId = (reason: ErrorReason) => {
  const name = reason
    .toLowerCase()
    .split('_')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');

  return reason.endsWith('_ERROR') ? name : `${name}Error`;
};

function createErrorSchema(reason: ErrorReason): z.ZodType {
  return z
    .object({
      error: z.object({
        status: z.literal(ERROR_STATUS_BY_REASON[reason]),
        reason: z.literal(reason),
        message: z.string(),
        fieldViolations: z.array(fieldViolationSchema).optional(),
      }),
    })
    .meta({ id: toSchemaId(reason) });
}

function cachedErrorSchema(reason: ErrorReason): z.ZodType {
  const cached = schemaCache.get(reason);

  if (cached) {
    return cached;
  }

  const schema = createErrorSchema(reason);

  schemaCache.set(reason, schema);

  return schema;
}

export function errorSchema(...reasons: [ErrorReason, ...ErrorReason[]]): z.ZodType {
  const [first, ...rest] = reasons.map(cachedErrorSchema);

  return rest.length === 0 ? first : z.union([first, ...rest]);
}
