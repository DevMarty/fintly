import { z } from 'zod';

import { currencyResponseSchema } from './currency-response.dto.js';

export const listCurrenciesResponseSchema = z
  .object({
    currencies: z.array(currencyResponseSchema),
  })
  .meta({ id: 'ListCurrenciesResponse' });

export type ListCurrenciesResponse = z.infer<typeof listCurrenciesResponseSchema>;
