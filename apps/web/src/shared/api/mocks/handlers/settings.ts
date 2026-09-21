import { findCurrencyById } from '../currencies';
import { http } from '../http';
import { getSessionOrThrow } from '../session';
import { getSettings, updateSettings } from '../settings';

export const settingsHandlers = [
  http.get('/settings', ({ cookies, response }) => {
    const session = getSessionOrThrow(cookies);

    return response(200).json(getSettings(session.userId));
  }),

  http.patch('/settings', async ({ request, cookies, response }) => {
    const session = getSessionOrThrow(cookies);
    const body = await request.json();

    if (body.baseCurrencyId === undefined && body.showCurrencySymbol === undefined) {
      return response(422).json({
        code: 'VALIDATION_ERROR',
        message: 'Проверьте введённые данные',
        errors: { form: ['Нечего обновлять'] },
      });
    }

    if (body.baseCurrencyId && !findCurrencyById(session.userId, body.baseCurrencyId)) {
      return response(404).json({ code: 'NOT_FOUND', message: 'Валюта не найдена' });
    }

    return response(200).json(updateSettings(session.userId, body));
  }),
];
