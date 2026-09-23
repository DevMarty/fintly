import { z } from 'zod';

export const currencySchema = z
  .object({
    id: z.uuid().meta({ example: '11111111-1111-4111-8111-111111111111' }),
    code: z.string().meta({ example: 'RUB' }),
    symbol: z.string().meta({ example: '₽' }),
    minorUnits: z.int().min(0).max(4).meta({ example: 2 }),
    name: z.string().meta({ example: 'Российский рубль' }),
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
