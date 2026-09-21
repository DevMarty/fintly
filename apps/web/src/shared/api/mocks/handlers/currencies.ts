import { delay } from 'msw';

import { findCurrencyById, readCurrencies, setCurrencyEnabled } from '../currencies';
import { http } from '../http';
import { getSessionOrThrow } from '../session';
import { getSettings } from '../settings';

export const currenciesHandlers = [
  http.get('/currencies', async ({ cookies, response }) => {
    const session = getSessionOrThrow(cookies);

    // TODO: убрать задержку, добавлена чтобы видеть плейсхолдер загрузки
    await delay(1500);

    return response(200).json({ currencies: readCurrencies(session.userId) });
  }),

  http.get('/currencies/{currencyId}', ({ params, cookies, response }) => {
    const session = getSessionOrThrow(cookies);
    const currency = findCurrencyById(session.userId, params.currencyId);

    if (!currency) {
      return response(404).json({ code: 'NOT_FOUND', message: 'Валюта не найдена' });
    }

    return response(200).json(currency);
  }),

  http.put('/currencies/{currencyId}/enabled', async ({ request, params, cookies, response }) => {
    const session = getSessionOrThrow(cookies);
    const currency = findCurrencyById(session.userId, params.currencyId);

    if (!currency) {
      return response(404).json({ code: 'NOT_FOUND', message: 'Валюта не найдена' });
    }

    const { enabled } = await request.json();

    if (!enabled && getSettings(session.userId).baseCurrency.id === params.currencyId) {
      return response(409).json({
        code: 'CONFLICT',
        message: 'Нельзя выключить базовую валюту',
      });
    }

    const updated = setCurrencyEnabled(session.userId, params.currencyId, enabled);

    if (!updated) {
      return response(404).json({ code: 'NOT_FOUND', message: 'Валюта не найдена' });
    }

    return response(200).json(updated);
  }),
];
