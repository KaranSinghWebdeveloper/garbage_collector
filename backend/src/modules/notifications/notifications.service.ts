import { notificationRepository } from './notifications.repository.js';
import { calculatePagination, createPaginatedMeta } from '../../utils/pagination.js';

export class NotificationService {
  async getUserNotifications(userId: string, page?: number, limit?: number) {
    const p = calculatePagination(page, limit);
    const { rows, count } = await notificationRepository.findByUserId(userId, p.limit, p.offset);
    return {
      data: rows,
      meta: createPaginatedMeta(p.page, p.limit, count),
    };
  }

  async markAsRead(id: string, userId: string): Promise<boolean> {
    return await notificationRepository.markAsRead(id, userId);
  }

  async markAllAsRead(userId: string): Promise<number> {
    return await notificationRepository.markAllAsRead(userId);
  }
}

export const notificationService = new NotificationService();
