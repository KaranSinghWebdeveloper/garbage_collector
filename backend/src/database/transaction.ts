import { PoolClient } from 'pg';
import { pool } from './pool.js';
import { logger } from '../config/logger.js';

export const withTransaction = async <T>(
  callback: (client: PoolClient) => Promise<T>,
): Promise<T> => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await callback(client);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    await client.query('ROLLBACK');
    logger.error({ err: error }, 'PostgreSQL Transaction Rolled Back');
    throw error;
  } finally {
    client.release();
  }
};
