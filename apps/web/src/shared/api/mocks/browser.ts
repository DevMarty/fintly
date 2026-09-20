import { setupWorker } from 'msw/browser';
import { accountsHandlers } from './handlers/accounts';
import { authHandlers } from './handlers/auth';

export const worker = setupWorker(...authHandlers, ...accountsHandlers);
