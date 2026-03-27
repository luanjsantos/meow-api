import { Request, Response, NextFunction } from 'express';
import { HttpError } from '../errors/http-error';
import { ErrorResponse } from '../types/api-response';

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction,
): void {
  const status = err instanceof HttpError ? err.status : 500;
  const body: ErrorResponse = {
    error: err.message || 'Internal server error',
    status,
    path: req.originalUrl,
  };
  res.status(status).json(body);
}
