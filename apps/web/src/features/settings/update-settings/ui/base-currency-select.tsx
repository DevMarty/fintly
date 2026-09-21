import { useQuery } from '@tanstack/react-query';

import { currenciesQuery } from '@/entities/currency';
import { selectBaseCurrencyId, settingsQuery } from '@/entities/settings';

import { useUpdateSettings } from '../model/use-update-settings';

export function BaseCurrencySelect({ id }: { id?: string }) {
  const { data: baseCurrencyId } = useQuery({ ...settingsQuery, select: selectBaseCurrencyId });
  const currencies = useQuery(currenciesQuery);
  const { updateSettings, isPending } = useUpdateSettings();

  if (!baseCurrencyId || !currencies.data) {
    return null;
  }

  return (
    <select
      id={id}
      className="rounded-md border px-3 py-2 text-sm disabled:opacity-50"
      value={baseCurrencyId}
      disabled={isPending}
      onChange={(event) => updateSettings({ baseCurrencyId: event.target.value })}
    >
      {currencies.data.currencies
        .filter((currency) => currency.enabled)
        .map((currency) => (
          <option key={currency.id} value={currency.id}>
            {currency.code} — {currency.name}
          </option>
        ))}
    </select>
  );
}
