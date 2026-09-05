import { setupWorker } from 'msw/browser';
import { accountsHandlers } from './handlers/accounts';

export const worker = setupWorker(...accountsHandlers);
