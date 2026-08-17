import { apiClient } from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import type { Notification } from '@/types';

export const notificationService = {
  async getNotifications(_userId?: string): Promise<Notification[]> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.customer.notifications);
      return res.data?.data || res.data || [];
    } catch {
      return [];
    }
  },

  async markAsRead(id: string): Promise<void> {
    await apiClient.patch(`/notifications/${id}/read`);
  },

  async markAllAsRead(_userId?: string): Promise<void> {
    await apiClient.patch(API_ENDPOINTS.customer.markAllNotificationsRead);
  },
};
