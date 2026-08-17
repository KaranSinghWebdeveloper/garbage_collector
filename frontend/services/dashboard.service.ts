import { delay } from '@/lib/utils'
import { mockCustomerDashboard, mockCollectorDashboard, mockAdminDashboard } from '@/mock'
import type { CustomerDashboardStats, CollectorDashboardStats, AdminDashboardStats } from '@/types'

export const dashboardService = {
  async getCustomerStats(_customerId: string): Promise<CustomerDashboardStats> {
    await delay(500)
    return mockCustomerDashboard
  },

  async getCollectorStats(_collectorId: string): Promise<CollectorDashboardStats> {
    await delay(500)
    return mockCollectorDashboard
  },

  async getAdminStats(): Promise<AdminDashboardStats> {
    await delay(600)
    return mockAdminDashboard
  },
}
