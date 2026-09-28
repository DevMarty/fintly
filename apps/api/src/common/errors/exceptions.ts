import { HttpException } from '@nestjs/common';
import type { StandardSchemaV1 } from '@standard-schema/spec';

import type { FieldViolation } from './api-error.schema.js';
import { ERROR_STATUS_BY_REASON, type ErrorReason } from './error-reason.js';
import { HTTP_STATUS_BY_ERROR_STATUS, type ErrorStatus } from './error-status.js';

export class AppException extends HttpException {
  readonly errorStatus: ErrorStatus;

  constructor(
    readonly reason: ErrorReason,
    message: string,
    readonly fieldViolations?: FieldViolation[],
  ) {
    const errorStatus = ERROR_STATUS_BY_REASON[reason];

    super(message, HTTP_STATUS_BY_ERROR_STATUS[errorStatus]);
    this.errorStatus = errorStatus;
  }
}

const toPathKey = (segment: PropertyKey | StandardSchemaV1.PathSegment) =>
  typeof segment === 'object' ? segment.key : segment;

export class ValidationException extends AppException {
  constructor(fieldViolations: FieldViolation[]) {
    super('VALIDATION_FAILED', 'Проверьте поля формы', fieldViolations);
  }

  static fromIssues(this: void, issues: readonly StandardSchemaV1.Issue[]) {
    return new ValidationException(
      issues.map((issue) => {
        const field = issue.path?.map((segment) => String(toPathKey(segment))).join('.');

        return field ? { field, description: issue.message } : { description: issue.message };
      }),
    );
  }
}

export class ResourceNotFoundException extends AppException {
  constructor() {
    super('RESOURCE_NOT_FOUND', 'Ресурс не найден');
  }
}
