import app from './app.js';
import { config } from './config/env.js';
import { db } from './config/database.js';

const startServer = async () => {
  try {
    // Verify PostgreSQL Pool Connectivity on Startup
    const isDbHealthy = await db.checkHealth();
    if (isDbHealthy) {
      console.log(`[Database] PostgreSQL connection pool initialized (${config.db.host}:${config.db.port}/${config.db.name})`);
    } else {
      console.warn(`[Database] Warning: Initial PostgreSQL connection check failed. Will retry on request.`);
    }

    const server = app.listen(config.port, () => {
      console.log(`[Server] Garbage Collection Backend running in [${config.env}] mode on port ${config.port}`);
      console.log(`[Health] GET http://localhost:${config.port}/api/v1/health`);
    });

    // Graceful Shutdown Handlers
    const handleShutdown = async (signal: string) => {
      console.log(`[Server] Received ${signal}. Starting graceful shutdown...`);
      server.close(async () => {
        console.log('[Server] HTTP server closed.');
        await db.close();
        process.exit(0);
      });

      // Force shutdown if cleanup takes too long
      setTimeout(() => {
        console.error('[Server] Could not close connections in time, forcefully shutting down');
        process.exit(1);
      }, 10000);
    };

    process.on('SIGTERM', () => handleShutdown('SIGTERM'));
    process.on('SIGINT', () => handleShutdown('SIGINT'));
  } catch (error) {
    console.error('[Server] Failed to start backend server:', error);
    process.exit(1);
  }
};

startServer();
