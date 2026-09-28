import { z } from 'zod';

import { uuidSchema } from '../../common/schemas/uuid.schema.js';

export const currencyIdParamsSchema = z.object({
  currencyId: uuidSchema,
});

export type CurrencyIdParams = z.infer<typeof currencyIdParamsSchema>;
