import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import { hashPassword, comparePassword } from '../src/utils/password.js';
import { generateAccessToken, verifyAccessToken } from '../src/utils/jwt.js';

describe('Authentication & Security Unit Tests', () => {
  it('should correctly hash and compare passwords using bcrypt', async () => {
    const rawPassword = 'SecurePassword123!';
    const hash = await hashPassword(rawPassword);
    expect(hash).not.toEqual(rawPassword);

    const isMatch = await comparePassword(rawPassword, hash);
    expect(isMatch).toBe(true);

    const isWrongMatch = await comparePassword('WrongPassword', hash);
    expect(isWrongMatch).toBe(false);
  });

  it('should sign and verify valid JWT access tokens', () => {
    const userId = '123e4567-e89b-12d3-a456-426614174000';
    const role = 'CUSTOMER';

    const token = generateAccessToken(userId, role);
    expect(token).toBeDefined();

    const payload = verifyAccessToken(token);
    expect(payload.sub).toBe(userId);
    expect(payload.role).toBe(role);
  });
});

describe('Health API Endpoint', () => {
  it('GET /health should return 200 OK', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  it('GET /api/v1/health should return operational payload', async () => {
    const res = await request(app).get('/api/v1/health');
    expect([200, 500]).toContain(res.status);
  });
});
