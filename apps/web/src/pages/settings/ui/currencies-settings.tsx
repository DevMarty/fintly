import { useQuery } from '@tanstack/react-query';

import { currenciesQuery } from '@/entities/currency';
import { selectShowCurrencySymbol, settingsQuery } from '@/entities/settings';
import { CurrencyToggle } from '@/features/currency/toggle-enabled';
import { BaseCurrencySelect, ShowCurrencySymbolSwitch } from '@/features/settings/update-settings';

export function CurrenciesSettings() {
  const currencies = useQuery(currenciesQuery);
  const { data: showCurrencySymbol } = useQuery({
    ...settingsQuery,
    select: selectShowCurrencySymbol,
  });

  if (!currencies.data) {
    return <p className="p-4 text-sm text-muted-foreground">Загрузка…</p>;
  }

  return (
    <div className="flex flex-col gap-6 p-4">
      <section className="divide-y rounded-md border">
        <div className="flex items-center justify-between gap-4 p-4">
          <label htmlFor="base-currency" className="text-sm">
            Местная валюта
          </label>

          <BaseCurrencySelect id="base-currency" />
        </div>

        <div className="flex items-center justify-between gap-4 p-4">
          <span className="text-sm">Показывать знак валюты вместо кода</span>

          <ShowCurrencySymbolSwitch />
        </div>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-sm text-muted-foreground">Национальные валюты</h2>

        <ul className="divide-y rounded-md border">
          {currencies.data.currencies.map((currency) => (
            <li key={currency.id} className="flex items-center justify-between gap-4 p-4">
              <span className="flex items-baseline gap-2">
                <span className="w-12 font-medium">
                  {showCurrencySymbol ? currency.symbol : currency.code}
                </span>

                <span className="text-sm text-muted-foreground">
                  {currency.name} ({showCurrencySymbol ? currency.code : currency.symbol})
                </span>
              </span>

              <CurrencyToggle currency={currency} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
