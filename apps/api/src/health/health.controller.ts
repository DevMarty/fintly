import { Controller, Get, VERSION_NEUTRAL } from '@nestjs/common';
import { ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { z } from 'zod';

const healthSchema = z.object({ status: z.literal('ok') }).meta({ id: 'Health' });

type Health = z.infer<typeof healthSchema>;

@ApiTags('health')
@Controller({ path: 'health', version: VERSION_NEUTRAL })
export class HealthController {
  @Get()
  @ApiOkResponse({ standardSchema: healthSchema, description: 'Сервис отвечает' })
  check(): Health {
    return { status: 'ok' };
  }
}
