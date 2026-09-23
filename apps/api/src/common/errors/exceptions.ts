import { HttpException, UnprocessableEntityException, type HttpStatus } from '@nestjs/common';
import type { StandardSchemaV1 } from '@standard-schema/spec';

import type { FieldErrors } from './api-error.schema.js';
import type { ErrorCode } from './error-code.js';

export class AppException extends HttpException {
  constructor(
    public readonly code: Exclude<ErrorCode, 'VALIDATION_ERROR'>,
    message: string,
    statusCode: HttpStatus,
  ) {
    super(message, statusCode);
  }
}

export class ValidationException extends UnprocessableEntityException {
  constructor(
    public readonly fieldErrors: FieldErrors,
    public readonly formErrors: string[],
  ) {
    super('Не удалось проверить данные запроса');
  }

  static fromIssues(this: void, issues: readonly StandardSchemaV1.Issue[]) {
    const fieldErrors: FieldErrors = {};
    const formErrors: string[] = [];

    for (const issue of issues) {
      const path = issue.path?.map(String).join('.');

      if (!path) {
        formErrors.push(issue.message);
        continue;
      }

      fieldErrors[path] ??= [];
      fieldErrors[path].push(issue.message);
    }

    return new ValidationException(fieldErrors, formErrors);
  }
}

export abstract class DomainError extends Error {
  constructor(message: string) {
    super(message);
    this.name = new.target.name;
  }
}
