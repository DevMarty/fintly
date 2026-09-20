import 'react-router';

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  ACCOUNTS: '/accounts',
  ACCOUNTS_SECTION: '/accounts/:accountId/:operationId?',
  RECEIPTS: '/receipts',
  RECEIPTS_SECTION: '/receipts/:filter/:receiptId?',
  SETTINGS: '/settings',
  SETTINGS_SECTION: '/settings/:group?',
} as const;

export const SECTION_ALL = 'all';

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];

const REDIRECT_PARAM = 'redirect';

export const urlWithRedirect = (route: AppRoute, returnTo: string) =>
  `${route}?${REDIRECT_PARAM}=${encodeURIComponent(returnTo)}`;

export function readRedirectTarget(search: string) {
  const target = new URLSearchParams(search).get(REDIRECT_PARAM);

  return target?.startsWith('/') && !target.startsWith('//') ? target : ROUTES.HOME;
}

export type PathParams = {
  [ROUTES.ACCOUNTS_SECTION]: {
    accountId: string;
    operationId?: string;
  };
  [ROUTES.RECEIPTS_SECTION]: {
    filter: string;
    receiptId?: string;
  };
  [ROUTES.SETTINGS_SECTION]: {
    group?: string;
  };
};

type NoPathParams = Record<never, never>;

type RoutePath = (typeof ROUTES)[keyof typeof ROUTES];

type PathPages = {
  [P in RoutePath]: P extends keyof PathParams
    ? { params: PathParams[P] }
    : { params: NoPathParams };
};

declare module 'react-router' {
  interface Register {
    pages: PathPages;
  }
}
