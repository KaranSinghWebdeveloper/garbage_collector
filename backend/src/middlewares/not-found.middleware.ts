import { Request, Response } from 'express';
import { sendError } from '../utils/response.js';

export const notFoundHandler = (req: Request, res: Response): Response => {
  return sendError(res, `Resource not found: [${req.method}] ${req.originalUrl}`, 404, 'NOT_FOUND_ERROR');
};
