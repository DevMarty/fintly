import type { ApiSchemas } from '../types';
import { defaultCurrency, findCurrencyById } from './currencies';
import { readStorage, writeStorage } from './storage';

type StoredSettings = { baseCurrencyId: string };

const SETTINGS_STORAGE_KEY = 'msw:settings';

const readAll = () => readStorage<Record<string, StoredSettings>>(SETTINGS_STORAGE_KEY, {});

export function getSettings(userId: string): ApiSchemas['Settings'] {
  const stored = readAll()[userId];
  const currency = stored ? findCurrencyById(stored.baseCurrencyId) : undefined;

  return { baseCurrency: currency ?? defaultCurrency };
}

export function updateSettings(userId: string, patch: StoredSettings) {
  const all = readAll();

  writeStorage(SETTINGS_STORAGE_KEY, { ...all, [userId]: { ...all[userId], ...patch } });

  return getSettings(userId);
}
