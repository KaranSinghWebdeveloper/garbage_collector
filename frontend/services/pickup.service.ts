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

// apiClient returns JSON body directly: { success, data: { data: [...], meta: {} } }
// So res.data = paginated wrapper, res.data.data = actual records array
function extractArrayData(res: any): any[] {
  if (!res) return [];
  if (Array.isArray(res)) return res;
  // Response body: res.data = { data: [...], meta: {} }
  if (res.data && Array.isArray(res.data.data)) return res.data.data;
  // res.data is already the array
  if (Array.isArray(res.data)) return res.data;
  return [];
}

export const pickupService = {
  async getPickups(_customerId?: string): Promise<PaginatedResponse<Pickup>> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.customer.pickups);
      const data = extractArrayData(res);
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

  async acceptJob(id: string): Promise<any> {
    const res = await apiClient.post(API_ENDPOINTS.collector.acceptJob(id));
    return res.data;
  },

  async cancelAcceptanceJob(id: string): Promise<any> {
    const res = await apiClient.post(API_ENDPOINTS.collector.cancelAcceptanceJob(id));
    return res.data;
  },

  async completePickupWithOtp(id: string, otp: string): Promise<any> {
    const res = await apiClient.post(API_ENDPOINTS.collector.completeJob(id), { otp });
    return res.data;
  },

  async updatePickupStatus(id: string, status: PickupStatus, otp?: string): Promise<Pickup> {
    let action = 'accept';
    const s = status as string;
    if (s === 'ON_THE_WAY') action = 'start';
    else if (s === 'ARRIVED') action = 'arrive';
    else if (s === 'COMPLETED' || s === 'COLLECTED') action = 'complete';

    const body = (s === 'COMPLETED' || s === 'COLLECTED') && otp ? { otp } : {};
    const res = await apiClient.post(`/collector/jobs/${id}/${action}`, body);
    return res.data;
  },

  async getCollectorJobs(_collectorId?: string): Promise<Pickup[]> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.collector.jobs);
      return extractArrayData(res);
    } catch {
      return [];
    }
  },

  async getAllPickups(): Promise<Pickup[]> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.collector.jobs);
      return extractArrayData(res);
    } catch {
      return [];
    }
  },
};
