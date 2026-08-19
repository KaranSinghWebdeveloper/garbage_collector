import { Request, Response } from 'express';
import { adminService } from './admin.service.js';
import { wasteTypeService } from '../waste-types/waste-types.service.js';
import { pickupService } from '../pickups/pickups.service.js';
import { sendSuccess, sendPaginated } from '../../utils/response.js';
import { asyncHandler } from '../../utils/async-handler.js';

export const getAllUsers = asyncHandler(async (req: Request, res: Response) => {
  const page = req.query.page ? parseInt(req.query.page as string, 10) : 1;
  const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 20;
  const role = req.query.role as string | undefined;
  const status = req.query.status as string | undefined;

  const result = await adminService.getAllUsers(page, limit, role, status);
  return sendPaginated(res, result.data, result.meta, 'Admin users list retrieved');
});

export const getAllCollectors = asyncHandler(async (_req: Request, res: Response) => {
  const collectors = await adminService.getAllCollectors();
  return sendSuccess(res, collectors, 'Admin collectors list retrieved');
});

export const getAllCustomers = asyncHandler(async (_req: Request, res: Response) => {
  const customers = await adminService.getAllCustomers();
  return sendSuccess(res, customers, 'Admin customers list retrieved');
});

export const getCustomerById = asyncHandler(async (req: Request, res: Response) => {
  const customerDetails = await adminService.getCustomerById(req.params.id);
  return sendSuccess(res, customerDetails, 'Admin customer details retrieved');
});

export const updateUserStatus = asyncHandler(async (req: Request, res: Response) => {
  const { status } = req.body;
  const result = await adminService.updateUserStatus(req.params.id, status);
  return sendSuccess(res, result, 'User status updated');
});

export const getAdminDashboardStats = asyncHandler(async (_req: Request, res: Response) => {
  const stats = await adminService.getAdminDashboardStats();
  return sendSuccess(res, stats, 'Admin dashboard metrics retrieved');
});

export const getWeeklyOffDay = asyncHandler(async (_req: Request, res: Response) => {
  const data = adminService.getWeeklyOffDay();
  return sendSuccess(res, data, 'Weekly off day retrieved');
});

export const setWeeklyOffDay = asyncHandler(async (req: Request, res: Response) => {
  const { day } = req.body;
  const data = adminService.setWeeklyOffDay(day);
  return sendSuccess(res, data, 'Weekly off day updated successfully');
});

export const getOperatingRadius = asyncHandler(async (_req: Request, res: Response) => {
  const data = adminService.getOperatingRadius();
  return sendSuccess(res, data, 'Operating radius retrieved');
});

export const setOperatingRadius = asyncHandler(async (req: Request, res: Response) => {
  const { radiusKm } = req.body;
  const data = adminService.setOperatingRadius(radiusKm);
  return sendSuccess(res, data, 'Operating radius updated successfully');
});

export const createWasteType = asyncHandler(async (req: Request, res: Response) => {
  const { name, code, description } = req.body;
  const created = await wasteTypeService.createWasteType(name, code, description);
  return sendSuccess(res, created, 'Waste type created successfully', 201);
});

export const deactivateWasteType = asyncHandler(async (req: Request, res: Response) => {
  await wasteTypeService.deactivateWasteType(req.params.id);
  return sendSuccess(res, null, 'Waste type deactivated');
});

export const assignPickup = asyncHandler(async (req: Request, res: Response) => {
  const { collector_id } = req.body;
  const updated = await pickupService.assignCollector(req.params.id, collector_id);
  return sendSuccess(res, updated, 'Collector assigned to pickup successfully');
});
