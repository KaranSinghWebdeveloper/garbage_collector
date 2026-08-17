import { Response } from 'express';
import { HTTP_STATUS } from '../constants/index.js';

export interface ApiResponseOptions<T = any> {
  res: Response;
  statusCode?: number;
  message?: string;
  data?: T;
  meta?: Record<string, any>;
}

export const sendSuccess = <T = any>({
  res,
  statusCode = HTTP_STATUS.OK,
  message = 'Success',
  data,
  meta,
}: ApiResponseOptions<T>): Response => {
  return res.status(statusCode).json({
    success: true,
    message,
    data: data ?? null,
    ...(meta ? { meta } : {}),
  });
};

export const sendError = ({
  res,
  statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR,
  message = 'Something went wrong',
  code = 'INTERNAL_SERVER_ERROR',
  errors,
}: {
  res: Response;
  statusCode?: number;
  message?: string;
  code?: string;
  errors?: any;
}): Response => {
  return res.status(statusCode).json({
    success: false,
    message,
    error: {
      code,
      ...(errors ? { details: errors } : {}),
    },
  });
};
