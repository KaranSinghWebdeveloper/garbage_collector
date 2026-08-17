import dotenv from 'dotenv';
import path from 'path';
import { z } from 'zod';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.string().transform((val) => parseInt(val, 10)).default('5000'),
  DATABASE_URL: z.string().default('postgresql://postgres:postgres@localhost:5432/garbage_collector'),
  JWT_ACCESS_SECRET: z.string().default('super_secret_access_key_change_in_production'),
  JWT_REFRESH_SECRET: z.string().default('super_secret_refresh_key_change_in_production'),
  JWT_ACCESS_EXPIRES_IN: z.string().default('15m'),
  JWT_REFRESH_EXPIRES_IN: z.string().default('7d'),
  CORS_ORIGIN: z.string().default('http://localhost:3000'),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace']).default('info'),
  RAZORPAY_KEY_ID: z.string().default('rzp_test_mock_key_id'),
  RAZORPAY_KEY_SECRET: z.string().default('rzp_test_mock_key_secret'),
  RAZORPAY_WEBHOOK_SECRET: z.string().default('rzp_webhook_mock_secret'),
  RAZORPAY_MODE: z.enum(['test', 'live']).default('test'),
});

const _env = envSchema.safeParse(process.env);

if (!_env.success) {
  console.error('❌ Invalid Environment Configuration:', _env.error.format());
  throw new Error('Invalid Environment Configuration');
}

export const env = _env.data;
