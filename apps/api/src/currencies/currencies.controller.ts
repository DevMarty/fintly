import { Body, Controller, Get, Param, Patch } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiTags,
} from '@nestjs/swagger';

import { errorSchema, type ApiError } from '../common/errors/api-error.schema.js';
import { toListCurrenciesResponse, toCurrencyResponse } from './currencies.mapper.js';
import { CurrenciesService } from './currencies.service.js';
import { currencyIdParamsSchema, type CurrencyIdParams } from './dto/currency-id-params.dto.js';
import {
  listCurrenciesResponseSchema,
  type ListCurrenciesResponse,
} from './dto/list-currencies-response.dto.js';
import { currencyResponseSchema, type CurrencyResponse } from './dto/currency-response.dto.js';
import {
  updateCurrencyRequestSchema,
  type UpdateCurrencyRequest,
} from './dto/update-currency-request.dto.js';

const currencyNotFoundResponse = {
  standardSchema: errorSchema('CURRENCY_NOT_FOUND', 'RESOURCE_NOT_FOUND'),
  description: 'Валюта не найдена',
  example: {
    error: {
      status: 'NOT_FOUND',
      reason: 'CURRENCY_NOT_FOUND',
      message: 'Валюта не найдена',
    },
  } satisfies ApiError<'CURRENCY_NOT_FOUND'>,
};

@ApiTags('currencies')
@Controller('currencies')
export class CurrenciesController {
  constructor(private readonly currencies: CurrenciesService) {}

  @Get()
  @ApiOkResponse({ standardSchema: listCurrenciesResponseSchema, description: 'Список валют' })
  list(): ListCurrenciesResponse {
    return toListCurrenciesResponse(this.currencies.list());
  }

  @Get(':currencyId')
  @ApiOkResponse({ standardSchema: currencyResponseSchema, description: 'Валюта' })
  @ApiNotFoundResponse(currencyNotFoundResponse)
  get(
    @Param({ schema: currencyIdParamsSchema }) { currencyId }: CurrencyIdParams,
  ): CurrencyResponse {
    return toCurrencyResponse(this.currencies.get(currencyId));
  }

  @Patch(':currencyId')
  @ApiOkResponse({ standardSchema: currencyResponseSchema, description: 'Валюта после изменения' })
  @ApiBadRequestResponse({
    standardSchema: errorSchema('VALIDATION_FAILED'),
    description: 'Некорректное тело запроса',
    example: {
      error: {
        status: 'INVALID_ARGUMENT',
        reason: 'VALIDATION_FAILED',
        message: 'Проверьте поля формы',
        fieldViolations: [{ field: 'enabled', description: 'Значение должно быть true или false' }],
      },
    } satisfies ApiError<'VALIDATION_FAILED'>,
  })
  @ApiNotFoundResponse(currencyNotFoundResponse)
  update(
    @Param({ schema: currencyIdParamsSchema }) { currencyId }: CurrencyIdParams,
    @Body({ schema: updateCurrencyRequestSchema }) body: UpdateCurrencyRequest,
  ): CurrencyResponse {
    return toCurrencyResponse(this.currencies.update(currencyId, body));
  }
}
