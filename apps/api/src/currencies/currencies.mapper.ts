import type { Currency } from './currency.entity.js';
import type { ListCurrenciesResponse } from './dto/list-currencies-response.dto.js';
import type { CurrencyResponse } from './dto/currency-response.dto.js';

export function toCurrencyResponse(currency: Currency): CurrencyResponse {
  return {
    id: currency.id,
    code: currency.code,
    symbol: currency.symbol,
    minorUnits: currency.minorUnits,
    name: currency.name,
    enabled: currency.enabled,
  };
}

export function toListCurrenciesResponse(currencies: Currency[]): ListCurrenciesResponse {
  return { currencies: currencies.map(toCurrencyResponse) };
}
