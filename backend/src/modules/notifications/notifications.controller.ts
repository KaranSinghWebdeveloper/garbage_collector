import { Request, Response } from 'express';
import { notificationService } from './notifications.service.js';
import { sendSuccess, sendPaginated } from '../../utils/response.js';
import { asyncHandler } from '../../utils/async-handler.js';

export const getNotifications = asyncHandler(async (req: Request, res: Response) => {
  const page = req.query.page ? parseInt(req.query.page as string, 10) : 1;
  const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 20;

  const result = await notificationService.getUserNotifications(req.user!.id, page, limit);
  return sendPaginated(res, result.data, result.meta, 'Notifications retrieved');
});

export const markAsRead = asyncHandler(async (req: Request, res: Response) => {
  await notificationService.markAsRead(req.params.id, req.user!.id);
  return sendSuccess(res, null, 'Notification marked as read');
});

export const markAllAsRead = asyncHandler(async (req: Request, res: Response) => {
  const count = await notificationService.markAllAsRead(req.user!.id);
  return sendSuccess(res, { updatedCount: count }, 'All notifications marked as read');
});
