import { Request, Response } from 'express';
import { pickupService } from './pickups.service.js';
import { sendSuccess, sendPaginated } from '../../utils/response.js';
import { asyncHandler } from '../../utils/async-handler.js';

export const createPickup = asyncHandler(async (req: Request, res: Response) => {
  const pickup = await pickupService.createPickupRequest(req.user!.id, req.body);
  return sendSuccess(res, pickup, 'Pickup request created successfully', 201);
});

export const getCustomerPickups = asyncHandler(async (req: Request, res: Response) => {
  const page = req.query.page ? parseInt(req.query.page as string, 10) : 1;
  const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 20;
  const status = req.query.status as string | undefined;

  const result = await pickupService.getCustomerPickups(req.user!.id, page, limit, status);
  return sendPaginated(res, result.data, result.meta, 'Customer pickup requests retrieved');
});

export const getPickupById = asyncHandler(async (req: Request, res: Response) => {
  const pickup = await pickupService.getPickupById(req.params.id, req.user!.id, req.user!.role);
  return sendSuccess(res, pickup, 'Pickup request retrieved');
});

export const cancelPickup = asyncHandler(async (req: Request, res: Response) => {
  const updated = await pickupService.transitionStatus(req.params.id, 'CANCELLED', req.user!.id, req.user!.role);
  return sendSuccess(res, updated, 'Pickup request cancelled successfully');
});

export const acceptPickup = asyncHandler(async (req: Request, res: Response) => {
  const updated = await pickupService.transitionStatus(req.params.id, 'ACCEPTED', req.user!.id, req.user!.role);
  return sendSuccess(res, updated, 'Pickup accepted by collector');
});

export const rejectPickup = asyncHandler(async (req: Request, res: Response) => {
  const updated = await pickupService.transitionStatus(req.params.id, 'CANCELLED', req.user!.id, req.user!.role);
  return sendSuccess(res, updated, 'Pickup assignment rejected');
});

export const startPickup = asyncHandler(async (req: Request, res: Response) => {
  const updated = await pickupService.transitionStatus(req.params.id, 'ON_THE_WAY', req.user!.id, req.user!.role);
  return sendSuccess(res, updated, 'Collector on the way for pickup');
});

export const arrivePickup = asyncHandler(async (req: Request, res: Response) => {
  const updated = await pickupService.transitionStatus(req.params.id, 'ARRIVED', req.user!.id, req.user!.role);
  return sendSuccess(res, updated, 'Collector arrived at pickup location');
});

export const completePickup = asyncHandler(async (req: Request, res: Response) => {
  const updated = await pickupService.transitionStatus(req.params.id, 'COLLECTED', req.user!.id, req.user!.role);
  return sendSuccess(res, updated, 'Pickup marked as complete');
});

export const assignPickup = asyncHandler(async (req: Request, res: Response) => {
  const { collector_id } = req.body;
  const updated = await pickupService.assignCollector(req.params.id, collector_id);
  return sendSuccess(res, updated, 'Collector assigned to pickup successfully');
});
