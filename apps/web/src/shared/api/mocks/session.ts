import { HttpResponse } from 'msw';
import type { ApiSchemas } from '../types';
import { readStorage, writeStorage } from './storage';

type AuthSessionRecord = Omit<ApiSchemas['AuthSession'], 'current'> & {
  token: string;
  userId: string;
  revokedAt: string | null;
};

export type CurrentSession = Pick<AuthSessionRecord, 'id' | 'userId'>;

const SESSION_COOKIE = 'sid';
const SESSION_MAX_AGE_SECONDS = 30 * 24 * 60 * 60;
const SESSIONS_STORAGE_KEY = 'msw:auth-sessions';

const readSessions = () => readStorage<AuthSessionRecord[]>(SESSIONS_STORAGE_KEY, []);
const writeSessions = (sessions: AuthSessionRecord[]) =>
  writeStorage(SESSIONS_STORAGE_KEY, sessions);

function generateSessionToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return btoa(String.fromCharCode(...bytes)).replace(/[+/=]/g, '');
}

function getDeviceName(request: Request) {
  const userAgent = request.headers.get('User-Agent') ?? navigator.userAgent;

  const browser =
    [
      ['Edg/', 'Edge'],
      ['Firefox/', 'Firefox'],
      ['Chrome/', 'Chrome'],
      ['Safari/', 'Safari'],
    ].find(([marker]) => userAgent.includes(marker))?.[1] ?? 'Браузер';

  const os = [
    ['iPhone', 'iOS'],
    ['iPad', 'iPadOS'],
    ['Android', 'Android'],
    ['Mac OS X', 'macOS'],
    ['Windows', 'Windows'],
    ['Linux', 'Linux'],
  ].find(([marker]) => userAgent.includes(marker))?.[1];

  return os ? `${browser}, ${os}` : browser;
}

function seedOtherDevices(userId: string, sessions: AuthSessionRecord[]) {
  if (sessions.some((item) => item.userId === userId)) return;

  const hoursAgo = (hours: number) => new Date(Date.now() - hours * 3_600_000).toISOString();

  sessions.push(
    {
      id: crypto.randomUUID(),
      token: generateSessionToken(),
      userId,
      deviceName: 'Safari, iOS',
      ip: '85.143.12.7',
      createdAt: hoursAgo(24 * 30),
      lastActiveAt: hoursAgo(2),
      revokedAt: null,
    },
    {
      id: crypto.randomUUID(),
      token: generateSessionToken(),
      userId,
      deviceName: 'Firefox, Windows',
      ip: '95.24.180.33',
      createdAt: hoursAgo(24 * 5),
      lastActiveAt: hoursAgo(24 * 3),
      revokedAt: null,
    },
  );
}

export function createAuthSession(userId: string, request: Request) {
  const sessions = readSessions();
  seedOtherDevices(userId, sessions);

  const now = new Date().toISOString();
  const session: AuthSessionRecord = {
    id: crypto.randomUUID(),
    token: generateSessionToken(),
    userId,
    deviceName: getDeviceName(request),
    ip: '127.0.0.1',
    createdAt: now,
    lastActiveAt: now,
    revokedAt: null,
  };

  writeSessions([...sessions, session]);
  return session;
}

export const createSessionCookie = (token: string) =>
  `${SESSION_COOKIE}=${token}; Max-Age=${SESSION_MAX_AGE_SECONDS}; Path=/; SameSite=Lax`;

export const clearSessionCookie = `${SESSION_COOKIE}=; Max-Age=0; Path=/`;

export function getActiveAuthSessions(
  userId: string,
  currentSessionId: string,
): ApiSchemas['AuthSession'][] {
  return readSessions()
    .filter((item) => item.userId === userId && !item.revokedAt)
    .map(({ id, deviceName, ip, createdAt, lastActiveAt }) => ({
      id,
      deviceName,
      ip,
      createdAt,
      lastActiveAt,
      current: id === currentSessionId,
    }))
    .sort(
      (a, b) =>
        Number(b.current) - Number(a.current) || b.lastActiveAt.localeCompare(a.lastActiveAt),
    );
}

export function revokeAuthSessions(predicate: (session: AuthSessionRecord) => boolean) {
  const now = new Date().toISOString();
  let revokedCount = 0;

  writeSessions(
    readSessions().map((item) => {
      if (item.revokedAt || !predicate(item)) return item;
      revokedCount++;
      return { ...item, revokedAt: now };
    }),
  );

  return revokedCount;
}

export function getSession(cookies: Record<string, string>): CurrentSession | null {
  const token = cookies[SESSION_COOKIE];

  if (!token) return null;

  const sessions = readSessions();
  const session = sessions.find((item) => item.token === token && !item.revokedAt);

  if (!session) return null;

  session.lastActiveAt = new Date().toISOString();
  writeSessions(sessions);

  return { id: session.id, userId: session.userId };
}

export function getSessionOrThrow(cookies: Record<string, string>) {
  const session = getSession(cookies);

  if (!session) {
    // eslint-disable-next-line @typescript-eslint/only-throw-error -- так принято в MSW
    throw HttpResponse.json(
      { code: 'UNAUTHORIZED', message: 'Требуется авторизация' },
      { status: 401 },
    );
  }

  return session;
}
