import { AppException } from '../common/errors/exceptions.js';

export class CurrencyNotFoundException extends AppException {
  constructor() {
    super('CURRENCY_NOT_FOUND', 'Валюта не найдена');
  }
}
