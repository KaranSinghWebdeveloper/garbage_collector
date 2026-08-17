import { delay } from '@/lib/utils'
import type { User, UserRole } from '@/types'

const DEMO_ACCOUNTS = {
  'customer@example.com': { id: 'cust-1', email: 'customer@example.com', phone: '+91 98765 43210', name: 'Priya Sharma', role: 'CUSTOMER' as UserRole, createdAt: '2024-01-15T09:00:00Z', updatedAt: '2024-08-01T09:00:00Z' },
  'collector@example.com': { id: 'col-1', email: 'collector@example.com', phone: '+91 55566 77788', name: 'Ramesh Kumar', role: 'COLLECTOR' as UserRole, createdAt: '2024-01-05T09:00:00Z', updatedAt: '2024-08-16T09:00:00Z' },
  'admin@example.com': { id: 'admin-1', email: 'admin@example.com', phone: '+91 99900 00001', name: 'Admin User', role: 'ADMIN' as UserRole, createdAt: '2024-01-01T09:00:00Z', updatedAt: '2024-08-16T09:00:00Z' },
}

export const authService = {
  async login(email: string, _password: string): Promise<User> {
    await delay(700)
    const user = DEMO_ACCOUNTS[email as keyof typeof DEMO_ACCOUNTS]
    if (!user) throw new Error('Invalid credentials. Use customer@example.com, collector@example.com, or admin@example.com')
    if (typeof window !== 'undefined') {
      localStorage.setItem('demo_user', JSON.stringify(user))
    }
    return user
  },

  async logout(): Promise<void> {
    await delay(200)
    if (typeof window !== 'undefined') {
      localStorage.removeItem('demo_user')
    }
  },

  getCurrentUser(): User | null {
    if (typeof window === 'undefined') return null
    const stored = localStorage.getItem('demo_user')
    if (!stored) return null
    try { return JSON.parse(stored) as User } catch { return null }
  },

  async register(data: { name: string; email: string; phone: string; password: string }): Promise<User> {
    await delay(900)
    const user: User = { id: 'cust-new-' + Date.now(), email: data.email, phone: data.phone, name: data.name, role: 'CUSTOMER', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
    if (typeof window !== 'undefined') {
      localStorage.setItem('demo_user', JSON.stringify(user))
    }
    return user
  },
}
