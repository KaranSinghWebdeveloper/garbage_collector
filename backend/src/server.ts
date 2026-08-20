import app from './app.js';
import { env } from './config/env.js';
import { logger } from './config/logger.js';
import { pool } from './database/pool.js';
import { checkDatabaseHealth } from './config/database.js';
import { initDailySubscriptionJob } from './jobs/daily-subscription.job.js';

const startServer = async () => {
  try {
    const isDbHealthy = await checkDatabaseHealth();
    if (isDbHealthy) {
      logger.info(`[Database] PostgreSQL pool initialized successfully on ${env.DATABASE_URL.split('@')[1] || 'localhost'}`);
    } else {
      logger.warn('[Database] Warning: Initial database health check returned unready.');
    }

    const server = app.listen(env.PORT, () => {
      logger.info(`🚀 Garbage Collection Backend running in [${env.NODE_ENV}] mode on port ${env.PORT}`);
      logger.info(`📊 Health Check: GET http://localhost:${env.PORT}/health`);
      logger.info(`📚 Swagger Documentation: http://localhost:${env.PORT}/api/docs`);
      initDailySubscriptionJob();
    });

    const handleShutdown = async (signal: string) => {
      logger.info(`[Server] Received ${signal}. Initiating graceful shutdown...`);
      server.close(async () => {
        logger.info('[Server] HTTP server closed.');
        try {
          await pool.end();
          logger.info('[Database] PostgreSQL connection pool closed.');
          process.exit(0);
        } catch (err) {
          logger.error({ err }, '[Database] Error closing PostgreSQL pool');
          process.exit(1);
        }
      });

      setTimeout(() => {
        logger.error('[Server] Graceful shutdown timed out. Forcing shutdown.');
        process.exit(1);
      }, 10000);
    };

    process.on('SIGTERM', () => handleShutdown('SIGTERM'));
    process.on('SIGINT', () => handleShutdown('SIGINT'));
  } catch (error) {
    logger.fatal({ err: error }, '[Server] Critical startup failure');
    process.exit(1);
  }
};

startServer();
