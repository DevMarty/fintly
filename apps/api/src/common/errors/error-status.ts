import { HttpStatus } from '@nestjs/common';

export const HTTP_STATUS_BY_ERROR_STATUS = {
  INVALID_ARGUMENT: HttpStatus.BAD_REQUEST,
  UNAUTHENTICATED: HttpStatus.UNAUTHORIZED,
  PERMISSION_DENIED: HttpStatus.FORBIDDEN,
  NOT_FOUND: HttpStatus.NOT_FOUND,
  FAILED_PRECONDITION: HttpStatus.UNPROCESSABLE_ENTITY,
  RESOURCE_EXHAUSTED: HttpStatus.TOO_MANY_REQUESTS,
  INTERNAL: HttpStatus.INTERNAL_SERVER_ERROR,
} as const satisfies Record<string, HttpStatus>;

export type ErrorStatus = keyof typeof HTTP_STATUS_BY_ERROR_STATUS;
