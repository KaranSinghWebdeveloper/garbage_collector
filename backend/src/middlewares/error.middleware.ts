import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/app-error.js';
import { sendError } from '../utils/api-response.js';
import { HTTP_STATUS, ERROR_CODES } from '../constants/index.js';
import { config } from '../config/env.js';

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  _next: NextFunction,
): Response => {
  if (config.env === 'development') {
    console.error('[Error Handler Log]:', err);
  }

  if (err instanceof AppError) {
    return sendError({
      res,
      statusCode: err.statusCode,
      message: err.message,
      code: err.errorCode,
    });
  }

  // Handle PostgreSQL Specific Syntax / Constraint Errors gracefully
  if (err.code && typeof err.code === 'string' && err.code.length === 5) {
    return sendError({
      res,
      statusCode: HTTP_STATUS.BAD_REQUEST,
      message: 'Database query execution error',
      code: ERROR_CODES.DB_ERROR,
      errors: config.env === 'development' ? { pgCode: err.code, detail: err.detail } : undefined,
    });
  }

  return sendError({
    res,
    statusCode: HTTP_STATUS.INTERNAL_SERVER_ERROR,
    message: 'Internal server error',
    code: ERROR_CODES.INTERNAL_ERROR,
  });
};
