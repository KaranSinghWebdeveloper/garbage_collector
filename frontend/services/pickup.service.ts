import { apiClient } from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import type { Pickup, PickupStatus, WasteCategory, PickupQuantity, Address, PaginatedResponse } from '@/types';

export interface CreatePickupData {
  wasteType: WasteCategory;
  quantity: PickupQuantity;
  photoUrl?: string;
  addressId: string;
  address: Address;
  scheduledDate: string;
  scheduledTimeSlot: string;
}

export const pickupService = {
  async getPickups(customerId?: string): Promise<PaginatedResponse<Pickup>> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.customer.pickups);
      const data = res.data?.data || res.data || [];
      return {
        data,
        total: data.length,
        page: 1,
        limit: 20,
        totalPages: 1,
      };
    } catch {
      return { data: [], total: 0, page: 1, limit: 20, totalPages: 0 };
    }
  },

  async getPickupById(id: string): Promise<Pickup | null> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.customer.pickupById(id));
      return res.data;
    } catch {
      return null;
    }
  },

  async createPickup(data: CreatePickupData): Promise<Pickup> {
    const fee = data.quantity === 'SMALL' ? 49 : data.quantity === 'MEDIUM' ? 69 : 99;
    const res = await apiClient.post(API_ENDPOINTS.customer.pickups, {
      address_id: data.addressId,
      scheduled_at: new Date(data.scheduledDate).toISOString(),
      pickup_type: 'ON_DEMAND',
      notes: `${data.wasteType} - ${data.quantity}`,
      estimated_amount: fee,
    });
    return res.data;
  },

  async updatePickupStatus(id: string, status: PickupStatus): Promise<Pickup> {
    let action = 'accept';
    const s = status as string;
    if (s === 'ON_THE_WAY') action = 'start';
    else if (s === 'ARRIVED') action = 'arrive';
    else if (s === 'COMPLETED' || s === 'COLLECTED') action = 'complete';

    const res = await apiClient.post(`/collector/jobs/${id}/${action}`);
    return res.data;
  },

  async getCollectorJobs(_collectorId?: string): Promise<Pickup[]> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.collector.jobs);
      return res.data?.data || res.data || [];
    } catch {
      return [];
    }
  },

  async getAllPickups(): Promise<Pickup[]> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.admin.dashboard);
      return res.data?.pickups || [];
    } catch {
      return [];
    }
  },
};
