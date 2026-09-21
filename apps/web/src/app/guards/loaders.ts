import { redirect, type LoaderFunctionArgs } from 'react-router';
import { ensureCurrentUser } from '@/entities/session';
import { ensureSettings } from '@/entities/settings';
import { ROUTES, urlWithRedirect } from '@/shared/model/routes';

export async function protectedLoader({ request }: LoaderFunctionArgs) {
  if (!(await ensureCurrentUser())) {
    const { pathname, search } = new URL(request.url);
    return redirect(urlWithRedirect(ROUTES.LOGIN, pathname + search));
  }

  await ensureSettings();

  return null;
}

export async function anonymousLoader() {
  return (await ensureCurrentUser()) ? redirect(ROUTES.HOME) : null;
}
