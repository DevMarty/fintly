import { z } from 'zod';

export const uuidSchema = z
  .uuid({ error: 'Значение должно быть UUID' })
  .meta({ example: '11111111-1111-4111-8111-111111111111' });
