import { AuthUser } from './auth.js';

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
      requestId?: string;
      rawBody?: Buffer;
    }
  }
}
