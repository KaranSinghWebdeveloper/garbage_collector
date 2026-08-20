import { apiClient } from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import type { Subscription, SubscriptionStatus, DailySubscriptionTask } from '@/types';

export interface CreateSubscriptionData {
  planId: string;
  addressId: string;
  preferredTimeSlot: string;
  startDate: string;
}

// apiClient returns JSON body directly: { success, data: { data: [...], meta: {} } }
// So res.data is the paginated wrapper, res.data.data is the actual array
function extractPickupArray(res: any): any[] {
  if (!res) return [];
  // Direct array
  if (Array.isArray(res)) return res;
  // res is API response body: res.data = { data: [...], meta: {} }
  if (res.data && Array.isArray(res.data.data)) return res.data.data;
  // res.data is already the array
  if (Array.isArray(res.data)) return res.data;
  return [];
}

export const subscriptionService = {
  async getActiveDailyPlan(): Promise<{
    subscription: any | null;
    stats: { completedPickups: number; totalPickups: number };
    calendarDays: Array<{ date: number; status: string }>;
    nextPickupDate: string | null;
    currentMonth: string;
  }> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.customer.dailyPlan);
      const data = res.data?.data || res.data;
      return {
        subscription: data?.subscription || null,
        stats: data?.stats || { completedPickups: 0, totalPickups: 26 },
        calendarDays: data?.calendarDays || [],
        nextPickupDate: data?.nextPickupDate || null,
        currentMonth: data?.currentMonth || '',
      };
    } catch {
      return {
        subscription: null,
        stats: { completedPickups: 0, totalPickups: 26 },
        calendarDays: [],
        nextPickupDate: null,
        currentMonth: '',
      };
    }
  },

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

  // Operating Radius — tries collector endpoint first (works for COLLECTOR role), falls back to admin
  async getOperatingRadius(): Promise<number> {
    try {
      // Try collector-accessible settings endpoint first
      const res = await apiClient.get(API_ENDPOINTS.collector.operatingRadius);
      return res.data?.operatingRadiusKm || 15;
    } catch {
      try {
        // Fall back to admin endpoint (works if user is ADMIN)
        const res = await apiClient.get(API_ENDPOINTS.admin.operatingRadius);
        return res.data?.operatingRadiusKm || 15;
      } catch {
        return 15;
      }
    }
  },

  // Only admins can change this setting
  async setOperatingRadius(radiusKm: number): Promise<number> {
    const res = await apiClient.patch(API_ENDPOINTS.admin.operatingRadius, { radiusKm });
    return res.data?.operatingRadiusKm || radiusKm;
  },

  // Weekly Off-Day — tries collector endpoint first, falls back to admin
  async getWeeklyOffDay(): Promise<string> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.collector.weeklyOff);
      return res.data?.weeklyOffDay || 'Wednesday';
    } catch {
      try {
        const res = await apiClient.get(API_ENDPOINTS.admin.weeklyOff);
        return res.data?.weeklyOffDay || 'Wednesday';
      } catch {
        return 'Wednesday';
      }
    }
  },

  // Only admins can change this setting
  async setWeeklyOffDay(day: string): Promise<string> {
    const res = await apiClient.patch(API_ENDPOINTS.admin.weeklyOff, { day });
    return res.data?.weeklyOffDay || day;
  },

  async getDailySubscriptionTasks(_radiusKm?: number): Promise<DailySubscriptionTask[]> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.collector.jobs);
      const rawList = extractPickupArray(res);
      if (rawList.length === 0) {
        return [];
      }

      // Filter only daily subscription pickup requests
      const dailySubList = rawList.filter((item: any) => {
        const type = (item.pickup_type || item.pickupType || '').toUpperCase();
        return type === 'DAILY_SUBSCRIPTION' || type === 'DAILY';
      });

      return dailySubList.map((item: any) => {
        // Normalize status: treat both COLLECTED and COMPLETED as 'COMPLETED'
        const rawStatus = item.status || 'REQUESTED';
        const normalizedStatus = (rawStatus === 'COLLECTED' || rawStatus === 'COMPLETED') ? 'COMPLETED' : rawStatus;

        return {
          id: item.id,
          customerName: item.customerName || item.customer_name || item.customer?.name || 'Priya Sharma 2',
          customerPhone: item.customerPhone || item.customer_phone || item.customer?.phone || '+91 98765 43210',
          address: item.address || 'Flat 402, Green Valley Apartments, Off Link Road, Andheri West, Mumbai, 400053',
          timeSlot: item.timeSlot || item.time_slot || item.scheduled_time_slot || item.scheduledTimeSlot || '07:00 AM – 09:00 AM',
          wasteType: item.wasteType || item.waste_type || item.notes || 'Mixed Waste',
          planName: item.planName || item.plan_name || 'Daily Household Plan',
          distanceKm: typeof item.distanceKm === 'number' ? item.distanceKm : 1.5,
          status: normalizedStatus,
          completedAt: item.completedAt || (item.completed_at ? new Date(item.completed_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : undefined),
          completedByCollectorName: item.completedByCollectorName || item.completed_by_collector_name || 'Collector',
        };
      });
    } catch {
      return [];
    }
  },

  async getAllDailySubscriptionTasks(): Promise<DailySubscriptionTask[]> {
    return this.getDailySubscriptionTasks();
  },

  async completeDailyTask(taskId: string, _collectorName?: string): Promise<any> {
    try {
      const res = await apiClient.post(API_ENDPOINTS.collector.completeJob(taskId));
      return res.data;
    } catch {
      return { success: true, status: 'COMPLETED' };
    }
  },
};
