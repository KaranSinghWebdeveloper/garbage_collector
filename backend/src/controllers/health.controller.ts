import { Request, Response } from 'express';
import { db } from '../config/database.js';
import { sendSuccess, sendError } from '../utils/api-response.js';
import { HTTP_STATUS } from '../constants/index.js';

export const getHealth = async (_req: Request, res: Response) => {
  const isDbHealthy = await db.checkHealth();

  if (!isDbHealthy) {
    return sendError({
      res,
      statusCode: HTTP_STATUS.INTERNAL_SERVER_ERROR,
      message: 'Database connection unhealthy',
      code: 'DATABASE_UNHEALTHY',
    });
  }

  return sendSuccess({
    res,
    statusCode: HTTP_STATUS.OK,
    message: 'Backend server and PostgreSQL database operational',
    data: {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      service: 'garbage-collection-backend',
    },
  });
};
