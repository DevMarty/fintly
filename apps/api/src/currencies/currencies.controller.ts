import { Body, Controller, Get, Param, Put } from '@nestjs/common';
import {
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiTags,
  ApiUnprocessableEntityResponse,
} from '@nestjs/swagger';

import { errorSchema } from '../common/errors/api-error.schema.js';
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
  @ApiOkResponse({ standardSchema: currencySchema, description: 'Валюта' })
  @ApiNotFoundResponse({
    standardSchema: errorSchema('CURRENCY_NOT_FOUND'),
    description: 'Валюта не найдена',
  })
  findOne(@Param('currencyId') currencyId: string): Currency {
    const currency = this.currencies.findOne(currencyId);

    if (!currency) {
      throw new CurrencyNotFoundException(currencyId);
    }

    return currency;
  }

  @Put(':currencyId/enabled')
  @ApiOkResponse({ standardSchema: currencySchema, description: 'Валюта после изменения' })
  @ApiUnprocessableEntityResponse({
    standardSchema: errorSchema('VALIDATION_ERROR'),
    description: 'Некорректное тело запроса',
  })
  @ApiNotFoundResponse({
    standardSchema: errorSchema('CURRENCY_NOT_FOUND'),
    description: 'Валюта не найдена',
  })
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
