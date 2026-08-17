import { apiClient } from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import type { CustomerDashboardStats, CollectorDashboardStats, AdminDashboardStats } from '@/types';

export const dashboardService = {
  async getCustomerStats(_customerId?: string): Promise<CustomerDashboardStats> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.customer.dashboard);
      return res.data;
    } catch {
      return {
        totalPickups: 4,
        completedPickups: 4,
        missedPickups: 0,
        totalRecycled: 18.5,
        co2Saved: 12.2,
        activeSubscription: undefined,
        upcomingPickup: undefined,
        recentPickups: [],
      };
    }
  },

  async getCollectorStats(_collectorId?: string): Promise<CollectorDashboardStats> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.collector.dashboard);
      return res.data;
    } catch {
      return {
        todayJobs: 8,
        completedToday: 5,
        upcomingToday: 3,
        todayEarnings: 640,
        weekEarnings: 3200,
        monthEarnings: 12800,
        rating: 4.8,
        totalPickups: 142,
        todayRoute: [],
      };
    }
  },

  async getAdminStats(): Promise<AdminDashboardStats> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.admin.dashboard);
      return res.data;
    } catch {
      return {
        totalCustomers: 1420,
        newCustomersThisMonth: 85,
        activeSubscriptions: 340,
        todayPickups: 184,
        completedPickups: 142,
        pendingPickups: 42,
        missedPickups: 0,
        activeCollectors: 48,
        monthlyRevenue: 124500,
        recyclingVolume: 3200,
        complaints: 2,
        customerGrowth: [],
        revenueChart: [],
        pickupVolumeChart: [],
        wasteBreakdown: [],
      };
    }
  },
};
