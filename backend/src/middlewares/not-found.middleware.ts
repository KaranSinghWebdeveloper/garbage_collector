import { Request, Response } from 'express';
import { sendError } from '../utils/api-response.js';
import { HTTP_STATUS, ERROR_CODES } from '../constants/index.js';

export const notFoundHandler = (req: Request, res: Response): Response => {
  return sendError({
    res,
    statusCode: HTTP_STATUS.NOT_FOUND,
    message: `Resource not found: [${req.method}] ${req.originalUrl}`,
    code: ERROR_CODES.NOT_FOUND,
  });
};
