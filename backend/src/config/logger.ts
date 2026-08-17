import pino from 'pino';
import { env } from './env.js';

export const logger = pino({
  level: env.LOG_LEVEL,
  redact: {
    paths: [
      'req.headers.authorization',
      'password',
      'password_hash',
      'passwordHash',
      'token',
      'accessToken',
      'refreshToken',
      'razorpay_key_secret',
      'razorpayKeySecret',
      'webhookSecret',
      'signature',
      'creditCard',
      'cvv',
      'pin',
    ],
    remove: true,
  },
  timestamp: pino.stdTimeFunctions.isoTime,
});
