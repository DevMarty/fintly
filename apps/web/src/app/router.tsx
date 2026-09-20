import { createBrowserRouter, redirect } from 'react-router';
import { RootLayout } from './layouts/root-layout';
import { Providers } from './providers';
import { ROUTES, SECTION_ALL } from '@/shared/model/routes';
import { PrivateLayout } from './layouts/private-layout';
import { OpenLayout } from './layouts/open-layout';
import { ErrorBoundary } from './error-boundary';
import { anonymousLoader, protectedLoader } from './guards/loaders';
import { ProtectedRoute } from './guards/protected-route';

export const router = createBrowserRouter([
  {
    element: (
      <Providers>
        <RootLayout />
      </Providers>
    ),
    errorElement: <ErrorBoundary />,
    children: [
      {
        loader: protectedLoader,
        element: (
          <ProtectedRoute>
            <PrivateLayout />
          </ProtectedRoute>
        ),

        children: [
          {
            path: ROUTES.ACCOUNTS,
            loader: () => redirect(`${ROUTES.ACCOUNTS}/${SECTION_ALL}`),
          },
          {
            path: ROUTES.ACCOUNTS_SECTION,
            lazy: () => import('@/pages/accounts/accounts.page'),
          },
          {
            path: ROUTES.RECEIPTS,
            loader: () => redirect(`${ROUTES.RECEIPTS}/${SECTION_ALL}`),
          },
          {
            path: ROUTES.RECEIPTS_SECTION,
            lazy: () => import('@/pages/receipts/receipts.page'),
          },
          {
            path: ROUTES.SETTINGS_SECTION,
            lazy: () => import('@/pages/settings/settings.page'),
          },
        ],
      },
      {
        loader: anonymousLoader,
        element: <OpenLayout />,
        children: [
          {
            path: ROUTES.LOGIN,
            lazy: () => import('@/pages/auth/login.page'),
          },
          {
            path: ROUTES.REGISTER,
            lazy: () => import('@/pages/auth/register.page'),
          },
        ],
      },
      {
        path: ROUTES.HOME,
        loader: () => redirect(`${ROUTES.ACCOUNTS}/${SECTION_ALL}`),
      },
    ],
  },
]);
