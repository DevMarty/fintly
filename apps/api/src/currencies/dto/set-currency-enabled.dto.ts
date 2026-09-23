import { z } from 'zod';

export const setCurrencyEnabledSchema = z
  .object({
    enabled: z.boolean('Значение должно быть true или false'),
  })
  .meta({ id: 'SetCurrencyEnabledRequest' });

export type SetCurrencyEnabledDto = z.infer<typeof setCurrencyEnabledSchema>;
