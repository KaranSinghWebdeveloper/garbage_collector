import { Request, Response } from 'express';
import { subscriptionService } from './subscriptions.service.js';
import { sendSuccess } from '../../utils/response.js';
import { asyncHandler } from '../../utils/async-handler.js';

export const getPlans = asyncHandler(async (_req: Request, res: Response) => {
  const plans = await subscriptionService.getPlans();
  return sendSuccess(res, plans, 'Subscription plans retrieved');
});

export const getSubscriptions = asyncHandler(async (req: Request, res: Response) => {
  const subs = await subscriptionService.getCustomerSubscriptions(req.user!.id);
  return sendSuccess(res, subs, 'Customer subscriptions retrieved');
});

export const getSubscriptionById = asyncHandler(async (req: Request, res: Response) => {
  const sub = await subscriptionService.getSubscriptionById(req.params.id, req.user!.id);
  return sendSuccess(res, sub, 'Subscription retrieved');
});

export const createSubscription = asyncHandler(async (req: Request, res: Response) => {
  const result = await subscriptionService.createSubscription(req.user!.id, req.body);
  return sendSuccess(res, result, 'Subscription order created', 201);
});

export const cancelSubscription = asyncHandler(async (req: Request, res: Response) => {
  await subscriptionService.cancelSubscription(req.params.id, req.user!.id);
  return sendSuccess(res, null, 'Subscription cancelled');
});

export const pauseSubscription = asyncHandler(async (req: Request, res: Response) => {
  await subscriptionService.pauseSubscription(req.params.id, req.user!.id);
  return sendSuccess(res, null, 'Subscription paused');
});

export const resumeSubscription = asyncHandler(async (req: Request, res: Response) => {
  await subscriptionService.resumeSubscription(req.params.id, req.user!.id);
  return sendSuccess(res, null, 'Subscription resumed');
});
