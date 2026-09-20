import { setupWorker } from 'msw/browser';
import { accountsHandlers } from './handlers/accounts';
import { authHandlers } from './handlers/auth';
import { currenciesHandlers } from './handlers/currencies';
import { settingsHandlers } from './handlers/settings';

export const worker = setupWorker(
  ...authHandlers,
  ...settingsHandlers,
  ...currenciesHandlers,
  ...accountsHandlers,
);
