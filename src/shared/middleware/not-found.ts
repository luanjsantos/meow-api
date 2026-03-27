import { Request, Response } from 'express';
import { ErrorResponse } from '../types/api-response';

export function notFoundHandler(req: Request, res: Response): void {
  const body: ErrorResponse = {
    error: 'Route not found',
    status: 404,
    path: req.originalUrl,
  };
  res.status(404).json(body);
}
