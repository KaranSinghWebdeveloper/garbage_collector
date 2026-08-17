import { Request, Response } from 'express';
import { authService } from './auth.service.js';
import { sendSuccess } from '../../utils/response.js';
import { asyncHandler } from '../../utils/async-handler.js';

export const register = asyncHandler(async (req: Request, res: Response) => {
  const result = await authService.register(req.body);
  return sendSuccess(res, result, 'User registered successfully', 201);
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { login, password } = req.body;
  const result = await authService.login(login, password);
  return sendSuccess(res, result, 'Login successful', 200);
});

export const refresh = asyncHandler(async (req: Request, res: Response) => {
  const { refreshToken } = req.body;
  const result = await authService.refreshToken(refreshToken);
  return sendSuccess(res, result, 'Access token refreshed successfully', 200);
});

export const logout = asyncHandler(async (_req: Request, res: Response) => {
  return sendSuccess(res, null, 'Logout successful', 200);
});

export const getMe = asyncHandler(async (req: Request, res: Response) => {
  const user = await authService.getCurrentUser(req.user!.id);
  return sendSuccess(res, user, 'Current user profile retrieved', 200);
});
