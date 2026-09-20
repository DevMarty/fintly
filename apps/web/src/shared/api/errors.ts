import type { ApiSchemas } from './types';

export const NETWORK_ERROR = 'NETWORK_ERROR';
export const UNKNOWN_ERROR = 'UNKNOWN_ERROR';

export type ErrorCode = ApiSchemas['ErrorCode'] | typeof NETWORK_ERROR | typeof UNKNOWN_ERROR;

const DEFAULT_MESSAGE = 'Что-то пошло не так. Попробуйте ещё раз';

export type ApiErrors = {
  form: string[];
  fields: Record<string, string[]>;
};

export const EMPTY_API_ERRORS: ApiErrors = { form: [], fields: {} };

type ApiErrorInfo = {
  code: ErrorCode;
  message: string;
  errors: ApiErrors;
};

export function parseApiError(error: unknown, fallback = DEFAULT_MESSAGE): ApiErrorInfo {
  if (error instanceof Error) {
    return { code: NETWORK_ERROR, message: fallback, errors: EMPTY_API_ERRORS };
  }

  if (!error || typeof error !== 'object') {
    return { code: UNKNOWN_ERROR, message: fallback, errors: EMPTY_API_ERRORS };
  }

  const { code, message, errors } = error as ApiSchemas['ApiError'];

  return {
    code: code ?? UNKNOWN_ERROR,
    message: message ?? fallback,
    errors: {
      form: errors?.form ?? [],
      fields: errors?.fields ?? {},
    },
  };
}

export function isRetriableError(error: unknown) {
  const { code } = parseApiError(error);

  return code === NETWORK_ERROR || code === UNKNOWN_ERROR || code === 'INTERNAL_ERROR';
}
