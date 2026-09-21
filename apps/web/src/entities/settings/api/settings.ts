import { rqClient } from '@/shared/api/instance';
import { queryClient } from '@/shared/api/query-client';
import type { ApiSchemas } from '@/shared/api/types';

export type Settings = ApiSchemas['Settings'];

export const settingsQuery = rqClient.queryOptions('get', '/settings', undefined, {
  staleTime: Infinity,
});

export const ensureSettings = () => queryClient.query({ ...settingsQuery, staleTime: 'static' });

export const setSettings = (settings: Settings) =>
  queryClient.setQueryData(settingsQuery.queryKey, settings);

export const selectBaseCurrencyId = (settings: Settings) => settings.baseCurrency.id;

export const selectShowCurrencySymbol = (settings: Settings) => settings.showCurrencySymbol;
