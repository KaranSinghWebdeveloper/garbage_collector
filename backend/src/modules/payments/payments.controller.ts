import { Request, Response } from 'express';
import { paymentService } from './payments.service.js';
import { sendSuccess, sendPaginated } from '../../utils/response.js';
import { asyncHandler } from '../../utils/async-handler.js';

export const getUserPayments = asyncHandler(async (req: Request, res: Response) => {
  const page = req.query.page ? parseInt(req.query.page as string, 10) : 1;
  const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 20;

  const result = await paymentService.getUserPayments(req.user!.id, page, limit);
  return sendPaginated(res, result.data, result.meta, 'User payments retrieved');
});

export const getPaymentById = asyncHandler(async (req: Request, res: Response) => {
  const payment = await paymentService.getPaymentById(req.params.id, req.user!.id);
  return sendSuccess(res, payment, 'Payment record retrieved');
});
