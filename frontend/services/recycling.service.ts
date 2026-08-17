import { apiClient } from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import type { RecyclingRequest } from '@/types';

export const recyclingService = {
  async getRequests(_customerId?: string): Promise<RecyclingRequest[]> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.customer.recycle);
      return res.data || [];
    } catch {
      return [];
    }
  },

  async createRequest(data: Partial<RecyclingRequest>): Promise<RecyclingRequest> {
    const res = await apiClient.post(API_ENDPOINTS.customer.recycleRequest, {
      addressId: data.addressId,
      materials: data.materials || ['Paper', 'Plastic'],
      estimatedWeightKg: 10,
    });
    return res.data;
  },

  async getAllForAdmin(): Promise<RecyclingRequest[]> {
    try {
      const res = await apiClient.get('/recycling/admin');
      return res.data || [];
    } catch {
      return [];
    }
  },
};
