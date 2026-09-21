import type { ApiSchemas } from '../types';
import { readStorage, writeStorage } from './storage';

type CurrencyCatalogItem = Omit<ApiSchemas['Currency'], 'enabled'>;

const ENABLED_STORAGE_KEY = 'msw:enabled-currencies';

export const rub: CurrencyCatalogItem = {
  id: '11111111-1111-4111-8111-111111111111',
  code: 'RUB',
  symbol: '₽',
  minorUnits: 2,
  name: 'Российский рубль',
};

export const usd: CurrencyCatalogItem = {
  id: '22222222-2222-4222-8222-222222222222',
  code: 'USD',
  symbol: '$',
  minorUnits: 2,
  name: 'Доллар США',
};

export const eur: CurrencyCatalogItem = {
  id: '33333333-3333-4333-8333-333333333333',
  code: 'EUR',
  symbol: '€',
  minorUnits: 2,
  name: 'Евро',
};

const catalog: CurrencyCatalogItem[] = [
  rub,
  usd,
  eur,
  {
    id: '44444444-4444-4444-8444-444444444444',
    code: 'AED',
    symbol: 'د.إ',
    minorUnits: 2,
    name: 'Дирхам ОАЭ',
  },
  {
    id: '55555555-5555-4555-8555-555555555555',
    code: 'AMD',
    symbol: '֏',
    minorUnits: 2,
    name: 'Армянский драм',
  },
  {
    id: '66666666-6666-4666-8666-666666666666',
    code: 'GEL',
    symbol: '₾',
    minorUnits: 2,
    name: 'Грузинский лари',
  },
  {
    id: '77777777-7777-4777-8777-777777777777',
    code: 'KZT',
    symbol: '₸',
    minorUnits: 2,
    name: 'Казахстанский тенге',
  },
  {
    id: '88888888-8888-4888-8888-888888888888',
    code: 'TRY',
    symbol: '₺',
    minorUnits: 2,
    name: 'Турецкая лира',
  },
];

export const defaultCurrency = rub;

const defaultEnabledIds = [rub.id, usd.id, eur.id];

const readEnabled = () => readStorage<Record<string, string[]>>(ENABLED_STORAGE_KEY, {});

const enabledIdsFor = (userId: string) => readEnabled()[userId] ?? defaultEnabledIds;

export function readCurrencies(userId: string): ApiSchemas['Currency'][] {
  const enabledIds = enabledIdsFor(userId);

  return catalog.map((item) => ({ ...item, enabled: enabledIds.includes(item.id) }));
}

export const findCurrencyById = (userId: string, id: string) =>
  readCurrencies(userId).find((item) => item.id === id);

export function setCurrencyEnabled(userId: string, id: string, enabled: boolean) {
  const enabledIds = enabledIdsFor(userId).filter((item) => item !== id);
  const next = enabled ? [...enabledIds, id] : enabledIds;

  writeStorage(ENABLED_STORAGE_KEY, { ...readEnabled(), [userId]: next });

  return findCurrencyById(userId, id);
}

export const toCurrencyRef = ({
  id,
  code,
  symbol,
  minorUnits,
}: CurrencyCatalogItem): ApiSchemas['CurrencyRef'] => ({ id, code, symbol, minorUnits });
