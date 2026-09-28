import { z } from 'zod';

export const updateCurrencyRequestSchema = z
  .object({
    enabled: z.boolean('Значение должно быть true или false').optional(),
  })
  .refine((body) => Object.keys(body).length > 0, 'Нужно передать хотя бы одно поле')
  .meta({ id: 'UpdateCurrencyRequest' });

export type UpdateCurrencyRequest = z.infer<typeof updateCurrencyRequestSchema>;
