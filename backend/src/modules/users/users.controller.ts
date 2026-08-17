import { Request, Response } from 'express';
import { userService } from './users.service.js';
import { sendSuccess } from '../../utils/response.js';
import { asyncHandler } from '../../utils/async-handler.js';

export const getMe = asyncHandler(async (req: Request, res: Response) => {
  const profile = await userService.getProfile(req.user!.id);
  return sendSuccess(res, profile, 'User profile retrieved', 200);
});

export const updateMe = asyncHandler(async (req: Request, res: Response) => {
  const updated = await userService.updateProfile(req.user!.id, req.body);
  return sendSuccess(res, updated, 'User profile updated', 200);
});
