import { rqClient } from '@/shared/api/instance';
import { queryClient } from '@/shared/api/query-client';
import type { ApiSchemas } from '@/shared/api/types';

export type Currency = ApiSchemas['Currency'];

export const currenciesQuery = rqClient.queryOptions('get', '/currencies', undefined, {
  staleTime: Infinity,
});

type CurrenciesData = { currencies: Currency[] };

export const setCurrency = (currency: Currency) =>
  queryClient.setQueryData<CurrenciesData>(currenciesQuery.queryKey, (prev) =>
    prev
      ? { currencies: prev.currencies.map((item) => (item.id === currency.id ? currency : item)) }
      : prev,
  );
