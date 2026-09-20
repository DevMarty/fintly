import { currencies, findCurrencyById } from '../currencies';
import { http } from '../http';
import { getSessionOrThrow } from '../session';

export const currenciesHandlers = [
  http.get('/currencies', ({ cookies, response }) => {
    getSessionOrThrow(cookies);

    return response(200).json({ currencies });
  }),

  http.get('/currencies/{currencyId}', ({ params, cookies, response }) => {
    getSessionOrThrow(cookies);
    const currency = findCurrencyById(params.currencyId);

    if (!currency) {
      return response(404).json({ code: 'NOT_FOUND', message: 'Валюта не найдена' });
    }

    return response(200).json(currency);
  }),
];
