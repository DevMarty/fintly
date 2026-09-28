import { StandardSchemaValidationPipe, type ArgumentMetadata } from '@nestjs/common';

import { ResourceNotFoundException, ValidationException } from '../errors/exceptions.js';

export class SchemaValidationPipe extends StandardSchemaValidationPipe {
  constructor() {
    super({ exceptionFactory: ValidationException.fromIssues });
  }

  override async transform<T>(value: T, metadata: ArgumentMetadata): Promise<T> {
    try {
      return await super.transform(value, metadata);
    } catch (error) {
      if (metadata.type === 'param' && error instanceof ValidationException) {
        throw new ResourceNotFoundException();
      }

      throw error;
    }
  }
}
