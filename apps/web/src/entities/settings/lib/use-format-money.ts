import { useQuery } from '@tanstack/react-query';

import type { MoneyCurrency } from '@/shared/lib/money';
import { formatMoney } from '@/shared/lib/money';

import { selectShowCurrencySymbol, settingsQuery } from '../api/settings';

export function useFormatMoney() {
  const { data: showCurrencySymbol = true } = useQuery({
    ...settingsQuery,
    select: selectShowCurrencySymbol,
  });

  return (amount: number, currency: MoneyCurrency) =>
    formatMoney(amount, currency, showCurrencySymbol);
}
