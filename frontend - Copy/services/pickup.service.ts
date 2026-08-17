// ============================================================
// Pickup Service — uses mock data, replace with real API later
// ============================================================
import { delay } from '@/lib/utils'
import { mockPickups } from '@/mock'
import type { Pickup, PickupStatus, WasteCategory, PickupQuantity, Address, PaginatedResponse } from '@/types'

export interface CreatePickupData {
  wasteType: WasteCategory
  quantity: PickupQuantity
  photoUrl?: string
  addressId: string
  address: Address
  scheduledDate: string
  scheduledTimeSlot: string
}

const pickups: Pickup[] = [...mockPickups]

export const pickupService = {
  async getPickups(customerId?: string): Promise<PaginatedResponse<Pickup>> {
    await delay(400)
    const data = customerId ? pickups.filter(p => p.customerId === customerId) : pickups
    return { data, total: data.length, page: 1, limit: 20, totalPages: 1 }
  },

  async getPickupById(id: string): Promise<Pickup | null> {
    await delay(300)
    return pickups.find(p => p.id === id) ?? null
  },

  async createPickup(data: CreatePickupData): Promise<Pickup> {
    await delay(800)
    const id = 'pu-' + Date.now().toString(36).toUpperCase()
    const fee = data.quantity === 'SMALL' ? 49 : data.quantity === 'MEDIUM' ? 69 : 99
    const gst = fee * 0.18
    const pickup: Pickup = {
      id,
      customerId: 'cust-1',
      wasteType: data.wasteType,
      quantity: data.quantity,
      photoUrl: data.photoUrl,
      address: data.address,
      scheduledDate: data.scheduledDate,
      scheduledTimeSlot: data.scheduledTimeSlot,
      status: 'PENDING',
      serviceFee: fee,
      gst,
      totalAmount: fee + gst,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    pickups.unshift(pickup)
    // Simulate assignment after 2s
    setTimeout(() => {
      pickup.status = 'ASSIGNED'
      pickup.collectorId = 'col-1'
    }, 2000)
    return pickup
  },

  async updatePickupStatus(id: string, status: PickupStatus): Promise<Pickup> {
    await delay(400)
    const pickup = pickups.find(p => p.id === id)
    if (!pickup) throw new Error('Pickup not found')
    pickup.status = status
    pickup.updatedAt = new Date().toISOString()
    if (status === 'COMPLETED') pickup.completedAt = new Date().toISOString()
    return pickup
  },

  async getCollectorJobs(collectorId: string): Promise<Pickup[]> {
    await delay(400)
    return pickups.filter(p => p.collectorId === collectorId)
  },

  async getAllPickups(): Promise<Pickup[]> {
    await delay(400)
    return pickups
  },
}
