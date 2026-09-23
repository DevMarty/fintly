export const HTTP_ERROR_CODES = [
  'VALIDATION_ERROR',
  'UNAUTHORIZED',
  'FORBIDDEN',
  'NOT_FOUND',
  'CONFLICT',
  'PAYLOAD_TOO_LARGE',
  'TOO_MANY_REQUESTS',
  'INTERNAL_ERROR',
] as const;

export const DOMAIN_ERROR_CODES = ['CURRENCY_NOT_FOUND'] as const;

export type HttpErrorCode = (typeof HTTP_ERROR_CODES)[number];
export type DomainErrorCode = (typeof DOMAIN_ERROR_CODES)[number];
export type ErrorCode = HttpErrorCode | DomainErrorCode;
