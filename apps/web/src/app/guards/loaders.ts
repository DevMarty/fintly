import { redirect, type LoaderFunctionArgs } from 'react-router';
import { ensureCurrentUser } from '@/entities/session';
import { ROUTES, urlWithRedirect } from '@/shared/model/routes';

export async function protectedLoader({ request }: LoaderFunctionArgs) {
  if (await ensureCurrentUser()) return null;

  const { pathname, search } = new URL(request.url);
  return redirect(urlWithRedirect(ROUTES.LOGIN, pathname + search));
}

export async function anonymousLoader() {
  return (await ensureCurrentUser()) ? redirect(ROUTES.HOME) : null;
}
