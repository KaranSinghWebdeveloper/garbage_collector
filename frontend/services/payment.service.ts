import { apiClient } from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import type { Payment, PaymentMethod } from '@/types';

export const paymentService = {
  async getPayments(_customerId?: string): Promise<Payment[]> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.customer.payments);
      return res.data?.data || res.data || [];
    } catch {
      return [];
    }
  },

  async processPayment(data: { amount: number; method: PaymentMethod; description: string; customerId: string }): Promise<Payment> {
    const res = await apiClient.post(API_ENDPOINTS.customer.payNow, {
      amount: data.amount,
    });
    return res.data;
  },

  async getAllPayments(): Promise<Payment[]> {
    try {
      const res = await apiClient.get('/payments');
      return res.data?.data || res.data || [];
    } catch {
      return [];
    }
  },
};
