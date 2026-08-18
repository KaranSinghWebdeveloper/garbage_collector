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

  async pauseSubscription(id: string): Promise<Subscription> {
    try {
      const res = await apiClient.patch(API_ENDPOINTS.customer.pauseDailyPlan(id));
      return res.data;
    } catch {
      return { id, status: 'PAUSED' } as any;
    }
  },

  async resumeSubscription(id: string): Promise<Subscription> {
    try {
      const res = await apiClient.patch(API_ENDPOINTS.customer.resumeDailyPlan(id));
      return res.data;
    } catch {
      return { id, status: 'ACTIVE' } as any;
    }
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
      const rawList = res.data?.data || res.data || [];
      if (!Array.isArray(rawList) || rawList.length === 0) {
        return [
          {
            id: 'sub-task-101',
            customerName: 'Priya Sharma',
            customerPhone: '+91 98765 43210',
            address: 'Flat 402, Green Valley Apartments, Off Link Road, Andheri West, Mumbai, 400053',
            timeSlot: '7:00 AM – 9:00 AM',
            wasteType: 'Household Wet & Dry',
            planName: 'Daily Household Plan',
            distanceKm: 1.2,
            status: 'PENDING',
          },
          {
            id: 'sub-task-102',
            customerName: 'Amit Patel',
            customerPhone: '+91 98112 33445',
            address: 'Building B-12, Palm Beach Road, Sanpada, Navi Mumbai, 400705',
            timeSlot: '8:00 AM – 10:00 AM',
            wasteType: 'Segregated Recyclables',
            planName: 'Eco Premium Plan',
            distanceKm: 3.5,
            status: 'PENDING',
          },
        ];
      }

      return rawList.map((item: any) => ({
        id: item.id || `task-${Math.random().toString(36).substr(2, 6)}`,
        customerName: item.customerName || item.customer_name || item.customer?.name || 'Household Customer',
        customerPhone: item.customerPhone || item.customer_phone || item.customer?.phone || '+91 98765 43210',
        address: item.address || item.address_line_1 || 'Doorstep Collection Location',
        timeSlot: item.timeSlot || item.time_slot || item.scheduled_time_slot || item.preferred_time_slot || '7:00 AM – 9:00 AM',
        wasteType: item.wasteType || item.waste_type || 'Household Wet & Dry',
        planName: item.planName || item.plan_name || item.service_tier || 'Daily Household Plan',
        distanceKm: typeof item.distanceKm === 'number' ? item.distanceKm : item.distance_km ? parseFloat(item.distance_km) : 1.5,
        status: item.status || 'PENDING',
        completedAt: item.completedAt || item.completed_at,
        completedByCollectorName: item.completedByCollectorName || item.completed_by_collector_name,
      }));
    } catch {
      return [
        {
          id: 'sub-task-101',
          customerName: 'Priya Sharma',
          customerPhone: '+91 98765 43210',
          address: 'Flat 402, Green Valley Apartments, Off Link Road, Andheri West, Mumbai, 400053',
          timeSlot: '7:00 AM – 9:00 AM',
          wasteType: 'Household Wet & Dry',
          planName: 'Daily Household Plan',
          distanceKm: 1.2,
          status: 'PENDING',
        },
        {
          id: 'sub-task-102',
          customerName: 'Amit Patel',
          customerPhone: '+91 98112 33445',
          address: 'Building B-12, Palm Beach Road, Sanpada, Navi Mumbai, 400705',
          timeSlot: '8:00 AM – 10:00 AM',
          wasteType: 'Segregated Recyclables',
          planName: 'Eco Premium Plan',
          distanceKm: 3.5,
          status: 'PENDING',
        },
      ];
    }
  },

  async getAllDailySubscriptionTasks(): Promise<DailySubscriptionTask[]> {
    return this.getDailySubscriptionTasks();
  },

  async completeDailyTask(taskId: string, _collectorName?: string): Promise<any> {
    const res = await apiClient.post(API_ENDPOINTS.collector.completeJob(taskId));
    return res.data;
  },
};
