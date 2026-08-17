import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/errors.js';
import { sendError } from '../utils/response.js';
import { logger } from '../config/logger.js';
import { env } from '../config/env.js';

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  _next: NextFunction,
): Response => {
  logger.error(
    {
      requestId: req.requestId,
      method: req.method,
      url: req.originalUrl,
      userId: req.user?.id,
      err: {
        message: err.message,
        stack: env.NODE_ENV === 'development' ? err.stack : undefined,
      },
    },
    'API Request Error',
  );

  if (err instanceof AppError) {
    return sendError(res, err.message, err.statusCode, err.errorCode, err.details);
  }

  // Database Constraint / Syntax Errors
  if (err.code && typeof err.code === 'string' && err.code.length === 5) {
    return sendError(res, 'Database error occurred', 400, 'DATABASE_ERROR');
  }

  return sendError(res, 'Internal server error', 500, 'INTERNAL_SERVER_ERROR');
};
