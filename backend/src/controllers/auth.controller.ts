import { Request, Response } from 'express';
import { authService } from '../services/auth.service.js';
import { sendSuccess } from '../utils/api-response.js';
import { HTTP_STATUS } from '../constants/index.js';
import { asyncHandler } from '../utils/async-handler.js';

export const register = asyncHandler(async (req: Request, res: Response) => {
  const { name, email, phone, password, role } = req.body;
  const result = await authService.register({
    name,
    email,
    phone,
    password_hash: password,
    role,
  });

  return sendSuccess({
    res,
    statusCode: HTTP_STATUS.CREATED,
    message: 'User registered successfully',
    data: result,
  });
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { login, password } = req.body;
  const result = await authService.login(login, password);

  return sendSuccess({
    res,
    statusCode: HTTP_STATUS.OK,
    message: 'User authenticated successfully',
    data: result,
  });
});
