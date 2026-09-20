import { useLocation, useNavigate } from 'react-router';
import { setCurrentUser } from '@/entities/session';
import type { ErrorCode } from '@/shared/api/errors';
import { EMPTY_API_ERRORS, parseApiError } from '@/shared/api/errors';
import { rqClient } from '@/shared/api/instance';
import type { ApiSchemas } from '@/shared/api/types';
import { readRedirectTarget } from '@/shared/model/routes';

const HANDLED_CODES: ErrorCode[] = ['VALIDATION_ERROR'];

export function useLogin() {
  const navigate = useNavigate();
  const { search } = useLocation();

  const loginMutation = rqClient.useMutation('post', '/auth/login', {
    meta: { handledCodes: HANDLED_CODES },
    onSuccess({ user }) {
      setCurrentUser(user);
      void navigate(readRedirectTarget(search), { replace: true });
    },
  });

  const login = (data: ApiSchemas['LoginRequest']) => {
    loginMutation.mutate({ body: data });
  };

  const { code, errors } = parseApiError(loginMutation.error);
  const isHandledHere = loginMutation.isError && HANDLED_CODES.includes(code);

  return {
    login,
    isPending: loginMutation.isPending,
    errors: isHandledHere ? errors : EMPTY_API_ERRORS,
  };
}
