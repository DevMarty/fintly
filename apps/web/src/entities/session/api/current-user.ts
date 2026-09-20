import { hashKey, queryOptions } from '@tanstack/react-query';
import { fetchClient } from '@/shared/api/instance';
import { queryClient } from '@/shared/api/query-client';
import type { ApiSchemas } from '@/shared/api/types';

export type CurrentUser = ApiSchemas['User'] | null;

type SessionEndReason = 'expired' | 'logout';

let lastEndReason: SessionEndReason | null = null;

export const currentUserQuery = queryOptions({
  queryKey: ['auth', 'me'],
  queryFn: async (): Promise<CurrentUser> => {
    const { data } = await fetchClient.GET('/auth/me');

    return data ?? null;
  },
  staleTime: Infinity,
  retry: false,
  meta: { handledCodes: ['UNAUTHORIZED'] },
});

const currentUserHash = hashKey(currentUserQuery.queryKey);

export const ensureCurrentUser = () =>
  queryClient.query({ ...currentUserQuery, staleTime: 'static' });

export const setCurrentUser = (user: CurrentUser) =>
  queryClient.setQueryData(currentUserQuery.queryKey, user);

export const getSessionEndReason = () => lastEndReason;

export function resetSession(reason: SessionEndReason = 'expired') {
  lastEndReason = reason;

  setCurrentUser(null);

  queryClient.removeQueries({ predicate: (query) => query.queryHash !== currentUserHash });
}
