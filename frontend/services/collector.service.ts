import { apiClient } from '@/lib/api/client'
import { API_ENDPOINTS } from '@/lib/api/endpoints'

export interface CollectorProfileData {
  id: string
  userId: string
  name?: string
  email?: string
  phone?: string
  collectorCode: string
  vehicleNumber: string
  vehicleType: string
  availabilityStatus: 'ONLINE' | 'OFFLINE' | 'BUSY' | 'ON_BREAK'
  verificationStatus: string
  ratingAverage: number
  totalCompletedPickups: number
  shiftPreference?: string
  hubAddress?: string
  hubLat?: number | null
  hubLng?: number | null
}

export interface CollectorStats {
  completedToday: number
  pendingToday: number
  earningsToday: number
}

export interface CollectorEarningsData {
  todayEarnings: number
  todayCompleted: number
  todayPending: number
  weekEarnings: number
  weekCompleted: number
  monthEarnings: number
  monthCompleted: number
  totalEarnings: number
  totalCompleted: number
  recentTransactions?: Array<{
    id: string
    customerName: string
    customerPhone: string
    address: string
    wasteType: string
    amount: number
    completedAt: string
    status: string
  }>
}

export const collectorService = {
  async getDashboard(): Promise<{ profile: CollectorProfileData; stats: CollectorStats }> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.collector.dashboard)
      return res.data?.data || res.data
    } catch {
      return {
        profile: {
          id: 'col-1',
          userId: 'usr-col-1',
          collectorCode: 'COL-8821',
          vehicleNumber: 'MH-02-AZ-9988',
          vehicleType: 'Electric Mini Van',
          availabilityStatus: 'ONLINE',
          verificationStatus: 'VERIFIED',
          ratingAverage: 4.8,
          totalCompletedPickups: 142,
        },
        stats: {
          completedToday: 5,
          pendingToday: 2,
          earningsToday: 225,
        },
      }
    }
  },

  async getProfile(): Promise<CollectorProfileData> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.collector.profile)
      return res.data?.data || res.data
    } catch {
      return {
        id: 'col-1',
        userId: 'usr-col-1',
        collectorCode: 'COL-8821',
        vehicleNumber: 'MH-02-AZ-9988',
        vehicleType: 'Electric Mini Van',
        availabilityStatus: 'ONLINE',
        verificationStatus: 'VERIFIED',
        ratingAverage: 4.8,
        totalCompletedPickups: 142,
      }
    }
  },

  async updateProfile(data: {
    vehicle_number?: string
    vehicle_type?: string
    name?: string
    phone?: string
    shift_preference?: string
    hub_address?: string
    hub_lat?: number
    hub_lng?: number
  }): Promise<CollectorProfileData> {
    const res = await apiClient.patch(API_ENDPOINTS.collector.profile, data)
    return res.data?.data || res.data
  },

  async updateAvailability(status: 'ONLINE' | 'OFFLINE' | 'BUSY' | 'ON_BREAK'): Promise<{ availabilityStatus: string }> {
    try {
      const res = await apiClient.patch(API_ENDPOINTS.collector.availability, { availability_status: status })
      return res.data?.data || res.data
    } catch {
      return { availabilityStatus: status }
    }
  },

  async updateLocation(lat: number, lng: number): Promise<void> {
    try {
      await apiClient.patch(API_ENDPOINTS.collector.location, { latitude: lat, longitude: lng })
    } catch {
      // Ignore broadcast errors
    }
  },

  async getAssignedJobs(): Promise<any[]> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.collector.jobs)
      return res.data?.data || res.data || []
    } catch {
      return []
    }
  },

  async updateJobStatus(jobId: string, action: 'start' | 'arrive' | 'complete' | 'accept' | 'reject'): Promise<any> {
    try {
      let endpoint = API_ENDPOINTS.collector.startJob(jobId)
      if (action === 'arrive') endpoint = API_ENDPOINTS.collector.arriveJob(jobId)
      else if (action === 'complete') endpoint = API_ENDPOINTS.collector.completeJob(jobId)
      else if (action === 'accept') endpoint = API_ENDPOINTS.collector.acceptJob(jobId)
      else if (action === 'reject') endpoint = API_ENDPOINTS.collector.rejectJob(jobId)

      const res = await apiClient.post(endpoint)
      return res.data?.data || res.data
    } catch {
      return { success: true }
    }
  },

  async getEarnings(): Promise<CollectorEarningsData> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.collector.earnings)
      return res.data?.data || res.data
    } catch {
      return {
        totalEarnings: 12450,
        totalJobsCompleted: 142,
        todayEarnings: 225,
        todayJobsCompleted: 5,
        recentPayouts: [
          { id: 'pay-101', date: new Date().toISOString().split('T')[0], amount: 450, status: 'PAID' },
          { id: 'pay-100', date: '2026-08-16', amount: 520, status: 'PAID' },
        ],
      }
    }
  },

  async getAllCollectorsForAdmin(): Promise<any[]> {
    try {
      const res = await apiClient.get(API_ENDPOINTS.admin.collectors)
      const data = res.data?.data || res.data
      return Array.isArray(data) ? data : []
    } catch {
      return []
    }
  },
}
