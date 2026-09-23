import { HttpStatus } from '@nestjs/common';

import { AppException } from '../common/errors/exceptions.js';

export class CurrencyNotFoundException extends AppException {
  constructor(currencyId: string) {
    super('CURRENCY_NOT_FOUND', `Валюта ${currencyId} не найдена`, HttpStatus.NOT_FOUND);
  }
}
