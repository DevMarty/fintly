import { Injectable } from '@nestjs/common';

import { isUuid } from '../common/is-uuid.js';
import type { Currency, CurrencyList } from './dto/currency.dto.js';

@Injectable()
export class CurrenciesService {
  private readonly currencies: Currency[] = [
    {
      id: '11111111-1111-4111-8111-111111111111',
      code: 'RUB',
      symbol: '₽',
      minorUnits: 2,
      name: 'Российский рубль',
      enabled: true,
    },
    {
      id: '22222222-2222-4222-8222-222222222222',
      code: 'USD',
      symbol: '$',
      minorUnits: 2,
      name: 'Доллар США',
      enabled: true,
    },
    {
      id: '33333333-3333-4333-8333-333333333333',
      code: 'EUR',
      symbol: '€',
      minorUnits: 2,
      name: 'Евро',
      enabled: false,
    },
  ];

  findAll(): CurrencyList {
    return { currencies: this.currencies };
  }

  findOne(id: string): Currency | undefined {
    return isUuid(id) ? this.currencies.find((item) => item.id === id) : undefined;
  }

  setEnabled(id: string, enabled: boolean): Currency | undefined {
    const currency = this.findOne(id);

    if (!currency) {
      return undefined;
    }

    currency.enabled = enabled;

    return currency;
  }
}
