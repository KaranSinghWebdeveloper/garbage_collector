import { Request, Response } from 'express';
import { customerService } from './customer.service.js';
import { sendSuccess } from '../../utils/response.js';
import { asyncHandler } from '../../utils/async-handler.js';

export const getDashboardStats = asyncHandler(async (req: Request, res: Response) => {
  const stats = await customerService.getDashboardStats(req.user!.id);
  return sendSuccess(res, stats, 'Customer dashboard metrics retrieved');
});

export const getProfile = asyncHandler(async (req: Request, res: Response) => {
  const profile = await customerService.getProfile(req.user!.id);
  return sendSuccess(res, profile, 'Customer profile retrieved');
});

export const updateProfile = asyncHandler(async (req: Request, res: Response) => {
  const updated = await customerService.updateProfile(req.user!.id, req.body);
  return sendSuccess(res, updated, 'Customer profile updated');
});

export const getAddresses = asyncHandler(async (req: Request, res: Response) => {
  const addresses = await customerService.getAddresses(req.user!.id);
  return sendSuccess(res, addresses, 'Customer addresses retrieved');
});

export const createAddress = asyncHandler(async (req: Request, res: Response) => {
  const address = await customerService.createAddress(req.user!.id, req.body);
  return sendSuccess(res, address, 'Customer doorstep address created', 201);
});

export const deleteAddress = asyncHandler(async (req: Request, res: Response) => {
  await customerService.deleteAddress(req.params.id, req.user!.id);
  return sendSuccess(res, null, 'Customer address deleted');
});

export const getPickups = asyncHandler(async (req: Request, res: Response) => {
  const page = req.query.page ? parseInt(req.query.page as string, 10) : 1;
  const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 20;
  const status = req.query.status as string | undefined;

  const result = await customerService.getPickups(req.user!.id, page, limit, status);
  return sendSuccess(res, result, 'Customer pickup requests retrieved');
});

export const createPickupRequest = asyncHandler(async (req: Request, res: Response) => {
  const pickup = await customerService.createPickupRequest(req.user!.id, req.body);
  return sendSuccess(res, pickup, 'Doorstep pickup request submitted successfully', 201);
});

export const getPickupById = asyncHandler(async (req: Request, res: Response) => {
  const pickup = await customerService.getPickupById(req.params.id, req.user!.id);
  return sendSuccess(res, pickup, 'Pickup request details retrieved');
});

export const cancelPickup = asyncHandler(async (req: Request, res: Response) => {
  const cancelled = await customerService.cancelPickup(req.params.id, req.user!.id);
  return sendSuccess(res, cancelled, 'Pickup request cancelled');
});

export const getCollectorTracking = asyncHandler(async (req: Request, res: Response) => {
  const tracking = await customerService.getCollectorTracking(req.params.pickupId, req.user!.id);
  return sendSuccess(res, tracking, 'Live driver tracking retrieved');
});

export const getDailyPlan = asyncHandler(async (req: Request, res: Response) => {
  const dailyPlan = await customerService.getDailyPlan(req.user!.id);
  return sendSuccess(res, dailyPlan, 'Daily plan subscription retrieved');
});

export const subscribeDailyPlan = asyncHandler(async (req: Request, res: Response) => {
  const { planId, addressId, preferredTimeSlot } = req.body;
  const subscription = await customerService.subscribeDailyPlan(req.user!.id, planId, addressId, preferredTimeSlot);
  return sendSuccess(res, subscription, 'Subscribed to daily household plan', 201);
});

export const pauseDailyPlan = asyncHandler(async (req: Request, res: Response) => {
  const result = await customerService.pauseDailyPlan(req.params.id, req.user!.id);
  return sendSuccess(res, result, 'Daily plan subscription paused');
});

export const resumeDailyPlan = asyncHandler(async (req: Request, res: Response) => {
  const result = await customerService.resumeDailyPlan(req.params.id, req.user!.id);
  return sendSuccess(res, result, 'Daily plan subscription resumed');
});

export const cancelDailyPlan = asyncHandler(async (req: Request, res: Response) => {
  const result = await customerService.cancelDailyPlan(req.params.id, req.user!.id);
  return sendSuccess(res, result, 'Daily plan subscription cancelled');
});

export const getRecyclingHistory = asyncHandler(async (req: Request, res: Response) => {
  const history = await customerService.getRecyclingHistory(req.user!.id);
  return sendSuccess(res, history, 'Customer scrap recycling history retrieved');
});

export const createRecyclingRequest = asyncHandler(async (req: Request, res: Response) => {
  const { addressId, materials, estimatedWeightKg } = req.body;
  const created = await customerService.createRecyclingRequest(req.user!.id, addressId, materials, estimatedWeightKg);
  return sendSuccess(res, created, 'Scrap recycling request submitted', 201);
});

export const getEcoPoints = asyncHandler(async (req: Request, res: Response) => {
  const points = await customerService.getEcoPoints(req.user!.id);
  return sendSuccess(res, points, 'Eco points balance & rewards catalog retrieved');
});

export const getPayments = asyncHandler(async (req: Request, res: Response) => {
  const page = req.query.page ? parseInt(req.query.page as string, 10) : 1;
  const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 20;

  const result = await customerService.getPayments(req.user!.id, page, limit);
  return sendSuccess(res, result, 'Customer payment history retrieved');
});

export const payNow = asyncHandler(async (req: Request, res: Response) => {
  const { amount, pickupRequestId } = req.body;
  const payment = await customerService.payNow(req.user!.id, amount, pickupRequestId);
  return sendSuccess(res, payment, 'Payment initiated successfully', 201);
});

export const getNotifications = asyncHandler(async (req: Request, res: Response) => {
  const page = req.query.page ? parseInt(req.query.page as string, 10) : 1;
  const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 20;

  const result = await customerService.getNotifications(req.user!.id, page, limit);
  return sendSuccess(res, result, 'Customer notifications retrieved');
});

export const markAllNotificationsRead = asyncHandler(async (req: Request, res: Response) => {
  const count = await customerService.markAllNotificationsRead(req.user!.id);
  return sendSuccess(res, { updatedCount: count }, 'All notifications marked as read');
});
