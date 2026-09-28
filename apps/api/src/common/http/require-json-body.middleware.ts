import { UnsupportedMediaTypeException } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';

export function requireJsonBody(request: Request, _response: Response, next: NextFunction) {
  if (request.is('application/json') === false) {
    next(new UnsupportedMediaTypeException());

    return;
  }

  next();
}
