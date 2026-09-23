import { existsSync } from 'node:fs';

import { z } from 'zod';

// .env нужен только для локального запуска, в production переменные приходят из окружения
if (existsSync('.env')) {
  process.loadEnvFile();
}

const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'production', 'test'], {
      error: 'допустимо development, production или test',
    })
    .default('development'),
  PORT: z.coerce
    .number({ error: 'должен быть числом' })
    .int({ error: 'должен быть целым числом' })
    .positive({ error: 'должен быть больше нуля' })
    .default(3000),
});

function readEnv() {
  const parsed = envSchema.safeParse(process.env);

  if (!parsed.success) {
    const problems = Object.entries(z.flattenError(parsed.error).fieldErrors)
      .map(([name, messages]) => `  ${name}: ${messages?.join(', ')}`)
      .join('\n');

    throw new Error(`Некорректные переменные окружения:\n${problems}`);
  }

  return parsed.data;
}

export const env = readEnv();
