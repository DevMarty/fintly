import { HttpResponse } from 'msw';
import type { ApiSchemas } from '../../types';
import { http } from '../http';
import { getSessionOrThrow } from '../session';

const rubRef: ApiSchemas['CurrencyRef'] = {
  id: '11111111-1111-4111-8111-111111111111',
  code: 'RUB',
  symbol: '₽',
  minorUnits: 2,
};

const groups: ApiSchemas['AccountGroup'][] = [
  {
    id: 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
    name: 'Кредитные карты',
    position: 0,
    total: 0,
    accountsCount: 0,
    currency: rubRef,
  },
  {
    id: 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb',
    name: 'Банки и наличные',
    position: 1,
    total: 0,
    accountsCount: 0,
    currency: rubRef,
  },
  {
    id: 'cccccccc-cccc-4ccc-8ccc-cccccccccccd',
    name: 'Вклады',
    position: 2,
    total: 0,
    accountsCount: 0,
    currency: rubRef,
  },
];

const accounts: ApiSchemas['Account'][] = [
  {
    id: '10101010-1010-4010-8010-101010101010',
    name: 'ВТБ',
    type: 'credit',
    position: 0,
    group: { id: groups[0].id, name: groups[0].name },
    balance: -8_250_000,
    currency: rubRef,
    archived: false,
  },
  {
    id: '20202020-2020-4020-8020-202020202020',
    name: 'Альфа',
    type: 'credit',
    position: 1,
    group: { id: groups[0].id, name: groups[0].name },
    balance: -4_540_000,
    currency: rubRef,
    archived: false,
  },
  {
    id: '30303030-3030-4030-8030-303030303030',
    name: 'Tinkoff Platinum',
    type: 'credit',
    position: 2,
    group: { id: groups[0].id, name: groups[0].name },
    balance: -952_000,
    currency: rubRef,
    archived: false,
  },
  {
    id: '40404040-4040-4040-8040-404040404040',
    name: 'Т-Банк Black',
    type: 'bank',
    position: 0,
    group: { id: groups[1].id, name: groups[1].name },
    balance: 18_425_000,
    currency: rubRef,
    archived: false,
  },
  {
    id: '50505050-5050-4050-8050-505050505050',
    name: 'Сбер',
    type: 'bank',
    position: 1,
    group: { id: groups[1].id, name: groups[1].name },
    balance: 32_680_000,
    currency: rubRef,
    archived: false,
  },
  {
    id: '60606060-6060-4060-8060-606060606060',
    name: 'Наличные',
    type: 'cash',
    position: 2,
    group: { id: groups[1].id, name: groups[1].name },
    balance: 11_333_000,
    currency: rubRef,
    archived: false,
  },
  {
    id: '70707070-7070-4070-8070-707070707070',
    name: 'Вклад Сбер 17%',
    type: 'deposit',
    position: 0,
    group: { id: groups[2].id, name: groups[2].name },
    balance: 150_000_000,
    currency: rubRef,
    archived: false,
  },
  {
    id: '80808080-8080-4080-8080-808080808080',
    name: 'Накопительный счёт',
    type: 'deposit',
    position: 1,
    group: { id: groups[2].id, name: groups[2].name },
    balance: 72_000_000,
    currency: rubRef,
    archived: false,
  },
];

for (const group of groups) {
  const groupAccounts = accounts.filter(
    (account) => account.group.id === group.id && !account.archived,
  );
  group.accountsCount = groupAccounts.length;
  group.total = groupAccounts.reduce((sum, account) => sum + account.balance, 0);
}

export const accountsHandlers = [
  http.get('/accounts', ({ request, cookies }) => {
    getSessionOrThrow(cookies);

    const archived = new URL(request.url).searchParams.get('archived') === 'true';
    return HttpResponse.json({
      accounts: accounts.filter((account) => account.archived === archived),
    });
  }),

  http.get('/account-groups', ({ cookies }) => {
    getSessionOrThrow(cookies);

    return HttpResponse.json({ groups });
  }),
];
