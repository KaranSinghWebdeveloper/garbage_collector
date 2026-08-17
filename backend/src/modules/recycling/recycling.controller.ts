import { Request, Response } from 'express';
import { recyclingService } from './recycling.service.js';
import { sendSuccess } from '../../utils/response.js';
import { asyncHandler } from '../../utils/async-handler.js';

export const getCustomerRequests = asyncHandler(async (req: Request, res: Response) => {
  const requests = await recyclingService.getCustomerRequests(req.user!.id);
  return sendSuccess(res, requests, 'Recycling requests retrieved');
});

export const createRequest = asyncHandler(async (req: Request, res: Response) => {
  const created = await recyclingService.createRequest(req.user!.id, req.body);
  return sendSuccess(res, created, 'Recycling request submitted successfully', 201);
});

export const getAllForAdmin = asyncHandler(async (_req: Request, res: Response) => {
  const requests = await recyclingService.getAllForAdmin();
  return sendSuccess(res, requests, 'All platform recycling requests retrieved');
});
