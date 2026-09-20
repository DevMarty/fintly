import { delay } from 'msw';
import { http } from '../http';
import {
  clearSessionCookie,
  createAuthSession,
  createSessionCookie,
  getActiveAuthSessions,
  getSessionOrThrow,
  revokeAuthSessions,
} from '../session';
import { createUser, findUserByEmail, findUserById } from '../users';

export const authHandlers = [
  http.post('/auth/login', async ({ request, response }) => {
    const body = await request.json();
    const found = findUserByEmail(body.email);

    await delay();

    if (!found || found.password !== body.password) {
      return response(422).json({
        code: 'VALIDATION_ERROR',
        message: 'Проверьте введённые данные',
        errors: { form: ['Неверный email или пароль'] },
      });
    }

    const session = createAuthSession(found.user.id, request);

    return response(200).json(
      { user: found.user },
      { headers: { 'Set-Cookie': createSessionCookie(session.token) } },
    );
  }),

  http.post('/auth/register', async ({ request, response }) => {
    const body = await request.json();

    await delay();

    if (findUserByEmail(body.email)) {
      return response(422).json({
        code: 'VALIDATION_ERROR',
        message: 'Проверьте введённые данные',
        errors: { fields: { email: ['Пользователь уже существует'] } },
      });
    }

    const user = createUser(body.email, body.password, body.name ?? null);
    const session = createAuthSession(user.id, request);

    return response(201).json(
      { user },
      { headers: { 'Set-Cookie': createSessionCookie(session.token) } },
    );
  }),

  http.post('/auth/logout', ({ cookies, response }) => {
    const session = getSessionOrThrow(cookies);
    revokeAuthSessions((item) => item.id === session.id);

    return response(204).empty({ headers: { 'Set-Cookie': clearSessionCookie } });
  }),

  http.get('/auth/me', ({ cookies, response }) => {
    const session = getSessionOrThrow(cookies);
    const user = findUserById(session.userId);

    if (!user) {
      return response(401).json({ code: 'UNAUTHORIZED', message: 'Требуется авторизация' });
    }

    return response(200).json(user);
  }),

  http.get('/auth/sessions', ({ cookies, response }) => {
    const session = getSessionOrThrow(cookies);

    return response(200).json({ sessions: getActiveAuthSessions(session.userId, session.id) });
  }),

  http.delete('/auth/sessions', ({ cookies, response }) => {
    const session = getSessionOrThrow(cookies);
    revokeAuthSessions((item) => item.userId === session.userId && item.id !== session.id);

    return response(204).empty();
  }),

  http.delete('/auth/sessions/{sessionId}', ({ cookies, params, response }) => {
    const session = getSessionOrThrow(cookies);
    const revokedCount = revokeAuthSessions(
      (item) => item.userId === session.userId && item.id === params.sessionId,
    );

    if (!revokedCount) {
      return response(404).json({ code: 'NOT_FOUND', message: 'Сессия не найдена' });
    }

    return response(204).empty();
  }),
];
