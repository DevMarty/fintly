import type { ApiSchemas } from '../types';
import { defaultCurrency, findCurrencyById, setCurrencyEnabled } from './currencies';
import { readStorage, writeStorage } from './storage';

type StoredSettings = {
  baseCurrencyId?: string;
  showCurrencySymbol?: boolean;
};

const SETTINGS_STORAGE_KEY = 'msw:settings';

const readAll = () => readStorage<Record<string, StoredSettings>>(SETTINGS_STORAGE_KEY, {});

export function getSettings(userId: string): ApiSchemas['Settings'] {
  const stored = readAll()[userId] ?? {};
  const baseCurrency = stored.baseCurrencyId
    ? findCurrencyById(userId, stored.baseCurrencyId)
    : undefined;

  return {
    baseCurrency: baseCurrency ?? { ...defaultCurrency, enabled: true },
    showCurrencySymbol: stored.showCurrencySymbol ?? true,
  };
}

export function updateSettings(userId: string, patch: StoredSettings) {
  const all = readAll();

  if (patch.baseCurrencyId) {
    setCurrencyEnabled(userId, patch.baseCurrencyId, true);
  }

  writeStorage(SETTINGS_STORAGE_KEY, { ...all, [userId]: { ...all[userId], ...patch } });

  return getSettings(userId);
}
