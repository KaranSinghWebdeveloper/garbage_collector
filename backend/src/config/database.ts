import { pool } from '../database/pool.js';
import { logger } from './logger.js';

export const checkDatabaseHealth = async (): Promise<boolean> => {
  try {
    const result = await pool.query('SELECT 1 AS healthy');
    return result.rows[0]?.healthy === 1;
  } catch (error) {
    logger.error({ err: error }, 'PostgreSQL Database Connection Health Check Failed');
    return false;
  }
};
