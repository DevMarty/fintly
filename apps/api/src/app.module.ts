import { Module } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';

import { ApiExceptionFilter } from './common/errors/api-exception.filter.js';
import { CurrenciesModule } from './currencies/currencies.module.js';
import { HealthController } from './health/health.controller.js';

@Module({
  imports: [CurrenciesModule],
  controllers: [HealthController],
  providers: [{ provide: APP_FILTER, useClass: ApiExceptionFilter }],
})
export class AppModule {}
