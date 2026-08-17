import { Request, Response } from 'express';
import { userService } from '../services/user.service.js';
import { sendSuccess } from '../utils/api-response.js';
import { HTTP_STATUS } from '../constants/index.js';
import { asyncHandler } from '../utils/async-handler.js';

export const getProfile = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.params.userId || (req as any).user?.id;
  const profile = await userService.getProfile(userId);

  return sendSuccess({
    res,
    statusCode: HTTP_STATUS.OK,
    message: 'User profile retrieved successfully',
    data: profile,
  });
});

export const getAddresses = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.params.userId || (req as any).user?.id;
  const addresses = await userService.getUserAddresses(userId);

  return sendSuccess({
    res,
    statusCode: HTTP_STATUS.OK,
    message: 'User addresses retrieved successfully',
    data: addresses,
  });
});

export const createAddress = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.params.userId || (req as any).user?.id;
  const address = await userService.addAddress({
    ...req.body,
    user_id: userId,
  });

  return sendSuccess({
    res,
    statusCode: HTTP_STATUS.CREATED,
    message: 'Address added successfully',
    data: address,
  });
});
