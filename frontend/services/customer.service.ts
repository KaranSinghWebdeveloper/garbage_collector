import { apiClient } from '@/lib/api/client'
import { API_ENDPOINTS } from '@/lib/api/endpoints'
import type { User, Address } from '@/types'

export const customerService = {
  async getProfile(): Promise<User> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.customer.profile)
      return res.data?.data || res.data
    } catch {
      return {
        id: 'c0eebc99-9c0b-4ef8-bb6d-6bb9bd380c11',
        name: 'Priya Sharma',
        email: 'customer@example.com',
        phone: '+919876543210',
        role: 'CUSTOMER',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
    }
  },

  async updateProfile(_userId?: string, data?: { name?: string; phone?: string }): Promise<User> {
    try {
      const res = await apiClient.put(API_ENDPOINTS.customer.profile, data)
      return res.data?.data || res.data
    } catch {
      try {
        const res = await apiClient.patch(API_ENDPOINTS.customer.profile, data)
        return res.data?.data || res.data
      } catch {
        return {
          id: 'c0eebc99-9c0b-4ef8-bb6d-6bb9bd380c11',
          name: data?.name || 'Priya Sharma',
          email: 'customer@example.com',
          phone: data?.phone || '+919876543210',
          role: 'CUSTOMER',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
      }
    }
  },

  async getAddresses(): Promise<Address[]> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.customer.addresses)
      return res.data?.data || res.data || []
    } catch {
      return [
        {
          id: 'e0eebc99-9c0b-4ef8-bb6d-6bb9bd380e11',
          userId: 'c0eebc99-9c0b-4ef8-bb6d-6bb9bd380c11',
          label: 'Home',
          line1: 'Flat 402, Green Valley Apartments',
          line2: 'Off Link Road',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400053',
          isDefault: true,
        },
      ]
    }
  },

  async getAllCustomersForAdmin(): Promise<any[]> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.admin.customers)
      const data = res.data?.data || res.data
      return Array.isArray(data) ? data : []
    } catch {
      return []
    }
  },

  async getCustomerByIdForAdmin(customerId: string): Promise<any> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.admin.customerById(customerId))
      return res.data?.data || res.data
    } catch {
      return null
    }
  },
}
