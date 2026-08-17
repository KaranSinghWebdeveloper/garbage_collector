import { Request, Response } from 'express';
import { pickupService } from '../services/pickup.service.js';
import { sendSuccess } from '../utils/api-response.js';
import { HTTP_STATUS } from '../constants/index.js';
import { asyncHandler } from '../utils/async-handler.js';

export const createPickup = asyncHandler(async (req: Request, res: Response) => {
  const { customer_id, address_id, scheduled_at, pickup_type, notes, estimated_amount } = req.body;
  const pickup = await pickupService.createPickupRequest({
    customer_id,
    address_id,
    scheduled_at: new Date(scheduled_at),
    pickup_type,
    notes,
    estimated_amount,
  });

  return sendSuccess({
    res,
    statusCode: HTTP_STATUS.CREATED,
    message: 'Pickup request created successfully',
    data: pickup,
  });
});

export const getPickupById = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const pickup = await pickupService.getPickupById(id);

  return sendSuccess({
    res,
    statusCode: HTTP_STATUS.OK,
    message: 'Pickup request retrieved successfully',
    data: pickup,
  });
});

export const getCustomerPickups = asyncHandler(async (req: Request, res: Response) => {
  const { customerId } = req.params;
  const pickups = await pickupService.getCustomerPickups(customerId);

  return sendSuccess({
    res,
    statusCode: HTTP_STATUS.OK,
    message: 'Customer pickup requests retrieved',
    data: pickups,
  });
});

export const updatePickupStatus = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;
  const updated = await pickupService.updateStatus(id, status);

  return sendSuccess({
    res,
    statusCode: HTTP_STATUS.OK,
    message: `Pickup status updated to ${status}`,
    data: updated,
  });
});
