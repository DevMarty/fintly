import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';
import type { ErrorCode } from './errors';
import { isRetriableError, parseApiError } from './errors';
import { handleGlobalError } from './handle-global-error';

const MAX_RETRIES = 2;

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => failureCount < MAX_RETRIES && isRetriableError(error),
    },

    mutations: {
      retry: false,
    },
  },

  queryCache: new QueryCache({
    onError: (error, query) => {
      if (!query.meta?.handledCodes?.includes(parseApiError(error).code)) {
        handleGlobalError(error);
      }
    },
  }),

  mutationCache: new MutationCache({
    onError: (error, _variables, _context, mutation) => {
      if (!mutation.meta?.handledCodes?.includes(parseApiError(error).code)) {
        handleGlobalError(error);
      }
    },
  }),
});

declare module '@tanstack/react-query' {
  interface Register {
    queryMeta: { handledCodes?: ErrorCode[] };
    mutationMeta: { handledCodes?: ErrorCode[] };
  }
}
