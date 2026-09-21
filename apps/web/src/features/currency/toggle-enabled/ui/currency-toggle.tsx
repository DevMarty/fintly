import { useQuery } from '@tanstack/react-query';

import type { Currency } from '@/entities/currency';
import { selectBaseCurrencyId, settingsQuery } from '@/entities/settings';
import { Switch } from '@/shared/ui/switch';

import { useToggleCurrency } from '../model/use-toggle-currency';

export function CurrencyToggle({ currency }: { currency: Currency }) {
  const { data: baseCurrencyId } = useQuery({ ...settingsQuery, select: selectBaseCurrencyId });
  const { toggleCurrency, isPending } = useToggleCurrency();

  return (
    <Switch
      label={`Включить ${currency.name}`}
      checked={currency.enabled}
      disabled={baseCurrencyId === currency.id || isPending}
      onChange={(checked) => toggleCurrency(currency.id, checked)}
    />
  );
}
