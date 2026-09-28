import {
  Catch,
  HttpException,
  HttpStatus,
  Logger,
  type ArgumentsHost,
  type ExceptionFilter,
} from '@nestjs/common';
import type { Response } from 'express';

import type { ApiError } from './api-error.schema.js';
import { COMMON_ERROR_REASONS, type CommonErrorReason } from './error-reason.js';
import { HTTP_STATUS_BY_ERROR_STATUS } from './error-status.js';
import { AppException } from './exceptions.js';

const REASON_BY_HTTP_STATUS: Partial<Record<number, CommonErrorReason>> = {
  [HttpStatus.BAD_REQUEST]: 'MALFORMED_REQUEST',
  [HttpStatus.UNAUTHORIZED]: 'AUTH_REQUIRED',
  [HttpStatus.FORBIDDEN]: 'ACCESS_DENIED',
  [HttpStatus.NOT_FOUND]: 'RESOURCE_NOT_FOUND',
  [HttpStatus.PAYLOAD_TOO_LARGE]: 'PAYLOAD_TOO_LARGE',
  [HttpStatus.UNSUPPORTED_MEDIA_TYPE]: 'UNSUPPORTED_MEDIA_TYPE',
  [HttpStatus.TOO_MANY_REQUESTS]: 'RATE_LIMITED',
};

const MESSAGE_BY_REASON: Record<CommonErrorReason, string> = {
  VALIDATION_FAILED: 'Проверьте поля формы',
  MALFORMED_REQUEST: 'Не удалось разобрать запрос',
  UNSUPPORTED_MEDIA_TYPE: 'Неподдерживаемый формат запроса',
  PAYLOAD_TOO_LARGE: 'Слишком большой запрос',
  AUTH_REQUIRED: 'Требуется авторизация',
  ACCESS_DENIED: 'Недостаточно прав',
  RESOURCE_NOT_FOUND: 'Ресурс не найден',
  CONSTRAINTS_VIOLATED: 'Проверьте выделенные поля',
  RATE_LIMITED: 'Слишком много запросов, попробуйте позже',
  INTERNAL_ERROR: 'Внутренняя ошибка сервера',
};

function isBodyParserError(exception: unknown): exception is Error & { status: number } {
  return (
    exception instanceof Error &&
    'expose' in exception &&
    exception.expose === true &&
    'status' in exception &&
    typeof exception.status === 'number'
  );
}

function commonReasonOf(exception: unknown): CommonErrorReason | undefined {
  if (exception instanceof HttpException) {
    return REASON_BY_HTTP_STATUS[exception.getStatus()];
  }

  return isBodyParserError(exception) ? REASON_BY_HTTP_STATUS[exception.status] : undefined;
}

@Catch()
export class ApiExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(ApiExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();

    if (exception instanceof AppException) {
      this.send(response, {
        status: exception.errorStatus,
        reason: exception.reason,
        message: exception.message,
        ...(exception.fieldViolations && { fieldViolations: exception.fieldViolations }),
      });

      return;
    }

    const reason = commonReasonOf(exception);

    if (reason) {
      this.logger.warn((exception as Error).message);
    } else {
      this.logger.error(exception);
    }

    const finalReason = reason ?? 'INTERNAL_ERROR';

    this.send(response, {
      status: COMMON_ERROR_REASONS[finalReason],
      reason: finalReason,
      message: MESSAGE_BY_REASON[finalReason],
    });
  }

  private send(response: Response, error: ApiError['error']) {
    response.status(HTTP_STATUS_BY_ERROR_STATUS[error.status]).json({ error });
  }
}
