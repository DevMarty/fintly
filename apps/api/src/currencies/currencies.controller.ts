import { Body, Controller, Get, Param, Put } from '@nestjs/common';
import {
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiParam,
  ApiTags,
  ApiUnprocessableEntityResponse,
} from '@nestjs/swagger';

import {
  errorSchema,
  type SimpleErrorResponse,
  type ValidationErrorResponse,
} from '../common/errors/api-error.schema.js';
import { CurrenciesService } from './currencies.service.js';
import { CurrencyNotFoundException } from './currencies.exceptions.js';
import {
  currencyListSchema,
  currencySchema,
  type Currency,
  type CurrencyList,
} from './dto/currency.dto.js';
import {
  setCurrencyEnabledSchema,
  type SetCurrencyEnabledDto,
} from './dto/set-currency-enabled.dto.js';

const currencyIdParam = { name: 'currencyId', format: 'uuid' };

const currencyNotFoundResponse = {
  standardSchema: errorSchema('CURRENCY_NOT_FOUND'),
  description: 'Валюта не найдена',
  example: {
    error: {
      code: 'CURRENCY_NOT_FOUND',
      message: 'Валюта 11111111-1111-4111-8111-111111111111 не найдена',
    },
  } satisfies SimpleErrorResponse,
};

@ApiTags('currencies')
@Controller('currencies')
export class CurrenciesController {
  constructor(private readonly currencies: CurrenciesService) {}

  @Get()
  @ApiOkResponse({ standardSchema: currencyListSchema, description: 'Список валют' })
  findAll(): CurrencyList {
    return this.currencies.findAll();
  }

  @Get(':currencyId')
  @ApiParam(currencyIdParam)
  @ApiOkResponse({ standardSchema: currencySchema, description: 'Валюта' })
  @ApiNotFoundResponse(currencyNotFoundResponse)
  findOne(@Param('currencyId') currencyId: string): Currency {
    const currency = this.currencies.findOne(currencyId);

    if (!currency) {
      throw new CurrencyNotFoundException(currencyId);
    }

    return currency;
  }

  @Put(':currencyId/enabled')
  @ApiParam(currencyIdParam)
  @ApiOkResponse({ standardSchema: currencySchema, description: 'Валюта после изменения' })
  @ApiUnprocessableEntityResponse({
    standardSchema: errorSchema('VALIDATION_ERROR'),
    description: 'Некорректное тело запроса',
    example: {
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Не удалось проверить данные запроса',
        fieldErrors: { enabled: ['Значение должно быть true или false'] },
        formErrors: [],
      },
    } satisfies ValidationErrorResponse,
  })
  @ApiNotFoundResponse(currencyNotFoundResponse)
  setEnabled(
    @Param('currencyId') currencyId: string,
    @Body({ schema: setCurrencyEnabledSchema }) body: SetCurrencyEnabledDto,
  ): Currency {
    const currency = this.currencies.setEnabled(currencyId, body.enabled);

    if (!currency) {
      throw new CurrencyNotFoundException(currencyId);
    }

    return currency;
  }
}
