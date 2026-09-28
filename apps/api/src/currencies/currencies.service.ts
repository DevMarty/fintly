import { Injectable } from '@nestjs/common';

import { CurrencyNotFoundException } from './currencies.exceptions.js';
import type { Currency } from './currency.entity.js';

export type UpdateCurrencyInput = Partial<Pick<Currency, 'enabled'>>;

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

  list(): Currency[] {
    return this.currencies;
  }

  get(id: string): Currency {
    const currency = this.currencies.find((item) => item.id === id);

    if (!currency) {
      throw new CurrencyNotFoundException();
    }

    return currency;
  }

  update(id: string, input: UpdateCurrencyInput): Currency {
    const currency = this.get(id);

    if (input.enabled !== undefined) {
      currency.enabled = input.enabled;
    }

    return currency;
  }
}
