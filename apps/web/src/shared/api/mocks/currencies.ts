import type { ApiSchemas } from '../types';

export const rub: ApiSchemas['Currency'] = {
  id: '11111111-1111-4111-8111-111111111111',
  code: 'RUB',
  symbol: '₽',
  minorUnits: 2,
  name: 'Российский рубль',
};

export const usd: ApiSchemas['Currency'] = {
  id: '22222222-2222-4222-8222-222222222222',
  code: 'USD',
  symbol: '$',
  minorUnits: 2,
  name: 'Доллар США',
};

export const eur: ApiSchemas['Currency'] = {
  id: '33333333-3333-4333-8333-333333333333',
  code: 'EUR',
  symbol: '€',
  minorUnits: 2,
  name: 'Евро',
};

export const currencies = [rub, usd, eur];

export const defaultCurrency = rub;

export const toCurrencyRef = ({
  id,
  code,
  symbol,
  minorUnits,
}: ApiSchemas['Currency']): ApiSchemas['CurrencyRef'] => ({ id, code, symbol, minorUnits });

export const findCurrencyById = (id: string) => currencies.find((item) => item.id === id);
