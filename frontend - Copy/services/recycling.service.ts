import { delay } from '@/lib/utils'
import { mockRecyclingRequests } from '@/mock'
import type { RecyclingRequest } from '@/types'

const requests: RecyclingRequest[] = [...mockRecyclingRequests]

export const recyclingService = {
  async getRequests(customerId: string): Promise<RecyclingRequest[]> {
    await delay(400)
    return requests.filter(r => r.customerId === customerId)
  },

  async createRequest(data: Partial<RecyclingRequest>): Promise<RecyclingRequest> {
    await delay(800)
    const req: RecyclingRequest = {
      id: 'rec-' + Date.now().toString(36).toUpperCase(),
      customerId: 'cust-1',
      materials: data.materials ?? [],
      addressId: data.addressId ?? 'addr-1',
      address: data.address!,
      scheduledDate: data.scheduledDate ?? '',
      scheduledTimeSlot: data.scheduledTimeSlot ?? '',
      status: 'SCHEDULED',
      createdAt: new Date().toISOString(),
    }
    requests.unshift(req)
    return req
  },

  async getAllForAdmin(): Promise<RecyclingRequest[]> {
    await delay(400)
    return requests
  },
}
