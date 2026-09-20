import { http } from '../http';
import { getSessionOrThrow } from '../session';
import { findCurrencyById } from '../currencies';
import { getSettings, updateSettings } from '../settings';

export const settingsHandlers = [
  http.get('/settings', ({ cookies, response }) => {
    const session = getSessionOrThrow(cookies);

    return response(200).json(getSettings(session.userId));
  }),

  http.patch('/settings', async ({ request, cookies, response }) => {
    const session = getSessionOrThrow(cookies);
    const body = await request.json();

    if (!body.baseCurrencyId) {
      return response(422).json({
        code: 'VALIDATION_ERROR',
        message: 'Проверьте введённые данные',
        errors: { form: ['Нечего обновлять'] },
      });
    }

    if (!findCurrencyById(body.baseCurrencyId)) {
      return response(404).json({ code: 'NOT_FOUND', message: 'Валюта не найдена' });
    }

    return response(200).json(
      updateSettings(session.userId, { baseCurrencyId: body.baseCurrencyId }),
    );
  }),
];
