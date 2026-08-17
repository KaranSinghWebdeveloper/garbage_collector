import { delay } from '@/lib/utils'
import { mockNotifications } from '@/mock'
import type { Notification } from '@/types'

const notifications: Notification[] = [...mockNotifications]

export const notificationService = {
  async getNotifications(userId: string): Promise<Notification[]> {
    await delay(300)
    return notifications.filter(n => n.userId === userId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  },

  async markAsRead(id: string): Promise<void> {
    await delay(200)
    const notif = notifications.find(n => n.id === id)
    if (notif) notif.isRead = true
  },

  async markAllAsRead(userId: string): Promise<void> {
    await delay(300)
    notifications.filter(n => n.userId === userId).forEach(n => { n.isRead = true })
  },

  getUnreadCount(userId: string): number {
    return notifications.filter(n => n.userId === userId && !n.isRead).length
  },
}
