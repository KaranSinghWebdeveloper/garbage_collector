import { delay } from '@/lib/utils'
import { mockSubscriptions, mockDailySubscriptionTasks, adminOperatingRadiusKm, setMockAdminOperatingRadiusKm, adminWeeklyOffDay, setMockAdminWeeklyOffDay } from '@/mock'
import type { Subscription, SubscriptionStatus, DailySubscriptionTask } from '@/types'

const subscriptions: Subscription[] = [...mockSubscriptions]
const dailyTasks: DailySubscriptionTask[] = [...mockDailySubscriptionTasks]
let currentRadiusKm = adminOperatingRadiusKm
let currentOffDay = adminWeeklyOffDay

export interface CreateSubscriptionData {
  planId: string
  addressId: string
  preferredTimeSlot: string
  startDate: string
}

export const subscriptionService = {
  async getSubscription(customerId: string): Promise<Subscription | null> {
    await delay(300)
    return subscriptions.find(s => s.customerId === customerId && s.status === 'ACTIVE') ?? null
  },

  async getAllSubscriptions(customerId: string): Promise<Subscription[]> {
    await delay(300)
    return subscriptions.filter(s => s.customerId === customerId)
  },

  async createSubscription(data: CreateSubscriptionData): Promise<Subscription> {
    await delay(600)
    const id = 'sub-' + Date.now().toString(36).toUpperCase()
    const existing = subscriptions[0]
    const sub: Subscription = {
      ...existing,
      id,
      planId: data.planId,
      preferredTimeSlot: data.preferredTimeSlot,
      startDate: data.startDate,
      status: 'ACTIVE',
      completedPickups: 0,
      missedPickups: 0,
      totalPickups: 26,
      completionRate: 100,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    subscriptions.unshift(sub)
    return sub
  },

  async updateSubscriptionStatus(id: string, status: SubscriptionStatus): Promise<Subscription> {
    await delay(300)
    const sub = subscriptions.find(s => s.id === id)
    if (!sub) throw new Error('Subscription not found')
    sub.status = status
    sub.updatedAt = new Date().toISOString()
    return sub
  },

  async getAllForAdmin(): Promise<Subscription[]> {
    await delay(300)
    return subscriptions
  },

  // ── Radius & Geofenced Daily Tasks ──────────────────────────
  async getOperatingRadius(): Promise<number> {
    await delay(100)
    return currentRadiusKm
  },

  async setOperatingRadius(radiusKm: number): Promise<number> {
    await delay(200)
    currentRadiusKm = radiusKm
    setMockAdminOperatingRadiusKm(radiusKm)
    return currentRadiusKm
  },

  // ── Weekly Off-Day Management ──────────────────────────────
  async getWeeklyOffDay(): Promise<string> {
    await delay(100)
    return currentOffDay
  },

  async setWeeklyOffDay(day: string): Promise<string> {
    await delay(200)
    currentOffDay = day
    setMockAdminWeeklyOffDay(day)
    return currentOffDay
  },

  async getDailySubscriptionTasks(radiusKm?: number): Promise<DailySubscriptionTask[]> {
    await delay(300)
    const activeRadius = radiusKm ?? currentRadiusKm
    return dailyTasks.filter(t => t.distanceKm <= activeRadius)
  },

  async getAllDailySubscriptionTasks(): Promise<DailySubscriptionTask[]> {
    await delay(300)
    return dailyTasks
  },

  async completeDailyTask(taskId: string, collectorName: string = 'Ramesh Kumar'): Promise<DailySubscriptionTask> {
    await delay(300)
    const task = dailyTasks.find(t => t.id === taskId)
    if (!task) throw new Error('Daily task not found')
    task.status = 'COMPLETED'
    task.completedAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    task.completedByCollectorName = collectorName

    // Also update main customer subscription stats if applicable
    const sub = subscriptions.find(s => s.id === task.subscriptionId)
    if (sub) {
      sub.completedPickups += 1
      sub.completionRate = Math.min(100, Math.round((sub.completedPickups / sub.totalPickups) * 100))
    }
    return task
  },
}
