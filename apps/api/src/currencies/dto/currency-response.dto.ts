import { z } from 'zod';

import { uuidSchema } from '../../common/schemas/uuid.schema.js';

export const currencyResponseSchema = z
  .object({
    id: uuidSchema,
    code: z.string().meta({ example: 'RUB' }),
    symbol: z.string().meta({ example: '₽' }),
    minorUnits: z.int().min(0).max(4).meta({ example: 2 }),
    name: z.string().meta({ example: 'Российский рубль' }),
    enabled: z.boolean(),
  })
  .meta({ id: 'Currency' });

export type CurrencyResponse = z.infer<typeof currencyResponseSchema>;
