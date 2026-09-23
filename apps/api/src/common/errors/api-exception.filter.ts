import {
  Catch,
  HttpException,
  HttpStatus,
  Logger,
  type ArgumentsHost,
  type ExceptionFilter,
} from '@nestjs/common';
import type { Response } from 'express';

import type { ApiErrorResponse } from './api-error.schema.js';
import { AppException, DomainError, ValidationException } from './exceptions.js';
import type { HttpErrorCode } from './error-code.js';

const CODE_BY_STATUS: Record<number, HttpErrorCode> = {
  [HttpStatus.BAD_REQUEST]: 'VALIDATION_ERROR',
  [HttpStatus.UNAUTHORIZED]: 'UNAUTHORIZED',
  [HttpStatus.FORBIDDEN]: 'FORBIDDEN',
  [HttpStatus.NOT_FOUND]: 'NOT_FOUND',
  [HttpStatus.CONFLICT]: 'CONFLICT',
  [HttpStatus.PAYLOAD_TOO_LARGE]: 'PAYLOAD_TOO_LARGE',
  [HttpStatus.UNSUPPORTED_MEDIA_TYPE]: 'VALIDATION_ERROR',
  [HttpStatus.UNPROCESSABLE_ENTITY]: 'VALIDATION_ERROR',
  [HttpStatus.TOO_MANY_REQUESTS]: 'TOO_MANY_REQUESTS',
};

const MESSAGE_BY_CODE: Record<HttpErrorCode, string> = {
  VALIDATION_ERROR: 'Не удалось проверить данные запроса',
  UNAUTHORIZED: 'Требуется авторизация',
  FORBIDDEN: 'Недостаточно прав',
  NOT_FOUND: 'Ресурс не найден',
  CONFLICT: 'Конфликт состояния ресурса',
  PAYLOAD_TOO_LARGE: 'Слишком большой запрос',
  TOO_MANY_REQUESTS: 'Слишком много запросов, попробуйте позже',
  INTERNAL_ERROR: 'Внутренняя ошибка сервера',
};

// ошибки body-parser (http-errors) не наследуют HttpException, но несут клиентский статус
function isClientHttpError(exception: unknown): exception is Error & { status: number } {
  return (
    exception instanceof Error &&
    'expose' in exception &&
    exception.expose === true &&
    'status' in exception &&
    typeof exception.status === 'number'
  );
}

function httpStatusOf(exception: unknown) {
  if (exception instanceof HttpException) {
    return exception.getStatus();
  }

  return isClientHttpError(exception) ? exception.status : undefined;
}

@Catch()
export class ApiExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(ApiExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();

    if (exception instanceof ValidationException) {
      this.send(response, exception.getStatus(), {
        code: 'VALIDATION_ERROR',
        message: exception.message,
        fieldErrors: exception.fieldErrors,
        formErrors: exception.formErrors,
      });

      return;
    }

    if (exception instanceof AppException) {
      this.send(response, exception.getStatus(), {
        code: exception.code,
        message: exception.message,
      });

      return;
    }

    const status = httpStatusOf(exception);

    if (status !== undefined) {
      const code = CODE_BY_STATUS[status] ?? 'INTERNAL_ERROR';
      const message = MESSAGE_BY_CODE[code];

      if (status in CODE_BY_STATUS) {
        this.logger.warn((exception as Error).message);
      } else {
        this.logger.error(`Статус ${status} не сопоставлен с кодом ошибки`, exception);
      }

      this.send(
        response,
        status,
        code === 'VALIDATION_ERROR'
          ? { code, message, fieldErrors: {}, formErrors: [] }
          : { code, message },
      );

      return;
    }

    if (exception instanceof DomainError) {
      this.logger.error(
        `Доменная ошибка ${exception.name} не переведена в HTTP-ответ: ${exception.message}`,
      );
    } else {
      this.logger.error(exception);
    }

    this.send(response, HttpStatus.INTERNAL_SERVER_ERROR, {
      code: 'INTERNAL_ERROR',
      message: MESSAGE_BY_CODE.INTERNAL_ERROR,
    });
  }

  private send(response: Response, status: number, error: ApiErrorResponse['error']) {
    response.status(status).json({ error });
  }
}
