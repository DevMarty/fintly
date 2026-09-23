import { z } from 'zod';

export const currencySchema = z
  .object({
    id: z.uuid(),
    code: z.string(),
    symbol: z.string(),
    minorUnits: z.int().min(0).max(4),
    name: z.string(),
    enabled: z.boolean(),
  })
  .meta({ id: 'Currency' });

export const currencyListSchema = z
  .object({
    currencies: z.array(currencySchema),
  })
  .meta({ id: 'CurrencyList' });

export type Currency = z.infer<typeof currencySchema>;
export type CurrencyList = z.infer<typeof currencyListSchema>;
