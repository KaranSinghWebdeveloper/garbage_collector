import { Request, Response } from 'express';
import { addressService } from './addresses.service.js';
import { sendSuccess } from '../../utils/response.js';
import { asyncHandler } from '../../utils/async-handler.js';

export const getAddresses = asyncHandler(async (req: Request, res: Response) => {
  const addresses = await addressService.getAddresses(req.user!.id);
  return sendSuccess(res, addresses, 'Addresses retrieved successfully');
});

export const getAddressById = asyncHandler(async (req: Request, res: Response) => {
  const address = await addressService.getAddressById(req.params.id, req.user!.id);
  return sendSuccess(res, address, 'Address retrieved successfully');
});

export const createAddress = asyncHandler(async (req: Request, res: Response) => {
  const address = await addressService.createAddress(req.user!.id, req.body);
  return sendSuccess(res, address, 'Address created successfully', 201);
});

export const deleteAddress = asyncHandler(async (req: Request, res: Response) => {
  await addressService.deleteAddress(req.params.id, req.user!.id);
  return sendSuccess(res, null, 'Address deleted successfully');
});
