import type { ApiSchemas } from '@/shared/api/types';

export type MoneyCurrency = Pick<ApiSchemas['CurrencyRef'], 'code' | 'symbol' | 'minorUnits'>;

export function formatMoney(amount: number, currency: MoneyCurrency, showSymbol: boolean) {
  const value = new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: currency.minorUnits,
    maximumFractionDigits: currency.minorUnits,
  }).format(amount / 10 ** currency.minorUnits);

  return `${value} ${showSymbol ? currency.symbol : currency.code}`;
}
