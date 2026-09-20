import { useQuery } from '@tanstack/react-query';
import { Navigate, useLocation } from 'react-router';
import { currentUserQuery, getSessionEndReason } from '@/entities/session';
import { ROUTES, urlWithRedirect } from '@/shared/model/routes';

export function ProtectedRoute({ children }: { children?: React.ReactNode }) {
  const { data: user } = useQuery(currentUserQuery);
  const location = useLocation();

  if (!user) {
    const loginUrl =
      getSessionEndReason() === 'logout'
        ? ROUTES.LOGIN
        : urlWithRedirect(ROUTES.LOGIN, location.pathname + location.search);

    return <Navigate to={loginUrl} replace />;
  }

  return children;
}
