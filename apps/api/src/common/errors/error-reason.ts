import type { ErrorStatus } from './error-status.js';

export const COMMON_ERROR_REASONS = {
  VALIDATION_FAILED: 'INVALID_ARGUMENT',
  MALFORMED_REQUEST: 'INVALID_ARGUMENT',
  UNSUPPORTED_MEDIA_TYPE: 'INVALID_ARGUMENT',
  PAYLOAD_TOO_LARGE: 'INVALID_ARGUMENT',
  AUTH_REQUIRED: 'UNAUTHENTICATED',
  ACCESS_DENIED: 'PERMISSION_DENIED',
  RESOURCE_NOT_FOUND: 'NOT_FOUND',
  CONSTRAINTS_VIOLATED: 'FAILED_PRECONDITION',
  RATE_LIMITED: 'RESOURCE_EXHAUSTED',
  INTERNAL_ERROR: 'INTERNAL',
} as const satisfies Record<string, ErrorStatus>;

export const DOMAIN_ERROR_REASONS = {
  CURRENCY_NOT_FOUND: 'NOT_FOUND',
} as const satisfies Record<string, ErrorStatus>;

export const ERROR_STATUS_BY_REASON = { ...COMMON_ERROR_REASONS, ...DOMAIN_ERROR_REASONS };

export type CommonErrorReason = keyof typeof COMMON_ERROR_REASONS;
export type ErrorReason = keyof typeof ERROR_STATUS_BY_REASON;
export type ErrorStatusOf<R extends ErrorReason> = (typeof ERROR_STATUS_BY_REASON)[R];
