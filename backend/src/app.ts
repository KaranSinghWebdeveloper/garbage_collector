import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import pinoHttp from 'pino-http';
import swaggerUi from 'swagger-ui-express';
import apiRoutes from './routes/index.js';
import { env } from './config/env.js';
import { logger } from './config/logger.js';
import { swaggerSpec } from './config/swagger.js';
import { requestIdMiddleware } from './middlewares/request-id.middleware.js';
import { errorHandler } from './middlewares/error.middleware.js';
import { notFoundHandler } from './middlewares/not-found.middleware.js';
import { generalRateLimiter } from './middlewares/rate-limit.middleware.js';

const app: Application = express();

// 1. Security Headers & Request ID
app.use(helmet());
app.use(requestIdMiddleware);

// 2. Structured HTTP Request Logging
app.use(
  pinoHttp({
    logger,
    customAttributeKeys: {
      req: 'request',
      res: 'response',
      err: 'error',
    },
  }),
);

// 3. Configurable CORS
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || origin.startsWith('http://localhost') || origin.startsWith('http://127.0.0.1')) {
        callback(null, true);
      } else {
        callback(null, true);
      }
    },
    credentials: true,
  }),
);

// 4. Rate Limiting
app.use(generalRateLimiter);

// 5. Body Parsers with Raw Body capture for Webhooks
app.use(
  express.json({
    limit: '10mb',
    verify: (req: Request, _res: Response, buf: Buffer) => {
      req.rawBody = buf;
    },
  }),
);
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// 6. Swagger API Documentation UI
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// 7. Base Health Check Endpoint
app.get('/health', (_req, res) => res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() }));

// 8. Main API v1 Routes
app.use('/api/v1', apiRoutes);

// 9. 404 Handler & Error Middleware
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
