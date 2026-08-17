import { apiClient } from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import type { Subscription, SubscriptionStatus, DailySubscriptionTask } from '@/types';

export interface CreateSubscriptionData {
  planId: string;
  addressId: string;
  preferredTimeSlot: string;
  startDate: string;
}

export const subscriptionService = {
  async getSubscription(_customerId?: string): Promise<Subscription | null> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.customer.dailyPlan);
      return res.data?.subscription || null;
    } catch {
      return null;
    }
  },

  async getAllSubscriptions(_customerId?: string): Promise<Subscription[]> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.customer.dailyPlan);
      return res.data?.subscription ? [res.data.subscription] : [];
    } catch {
      return [];
    }
  },

  async createSubscription(data: CreateSubscriptionData): Promise<Subscription> {
    const res = await apiClient.post(API_ENDPOINTS.customer.subscribeDailyPlan, data);
    return res.data;
  },

  async updateSubscriptionStatus(id: string, status: SubscriptionStatus): Promise<Subscription> {
    const action = status === 'PAUSED' ? 'pause' : status === 'CANCELLED' ? 'cancel' : 'resume';
    const res = await apiClient.patch(`/customer/daily-plan/${id}/${action}`);
    return res.data;
  },

  async getAllForAdmin(): Promise<Subscription[]> {
    try {
      const res = await apiClient.get('/subscriptions/plans');
      return res.data || [];
    } catch {
      return [];
    }
  },

  // Operating Radius
  async getOperatingRadius(): Promise<number> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.admin.operatingRadius);
      return res.data?.operatingRadiusKm || 15;
    } catch {
      return 15;
    }
  },

  async setOperatingRadius(radiusKm: number): Promise<number> {
    const res = await apiClient.patch(API_ENDPOINTS.admin.operatingRadius, { radiusKm });
    return res.data?.operatingRadiusKm || radiusKm;
  },

  // Weekly Off-Day Management
  async getWeeklyOffDay(): Promise<string> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.admin.weeklyOff);
      return res.data?.weeklyOffDay || 'Wednesday';
    } catch {
      return 'Wednesday';
    }
  },

  async setWeeklyOffDay(day: string): Promise<string> {
    const res = await apiClient.patch(API_ENDPOINTS.admin.weeklyOff, { day });
    return res.data?.weeklyOffDay || day;
  },

  async getDailySubscriptionTasks(_radiusKm?: number): Promise<DailySubscriptionTask[]> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.collector.jobs);
      return res.data?.data || [];
    } catch {
      return [];
    }
  },

  async getAllDailySubscriptionTasks(): Promise<DailySubscriptionTask[]> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.collector.jobs);
      return res.data?.data || [];
    } catch {
      return [];
    }
  },

  async completeDailyTask(taskId: string, _collectorName?: string): Promise<any> {
    const res = await apiClient.post(API_ENDPOINTS.collector.completeJob(taskId));
    return res.data;
  },
};
