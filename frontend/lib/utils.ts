import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format, formatDistanceToNow } from 'date-fns'

// ── cn (Tailwind className merge) ──────────────────────────
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// ── Currency formatting ────────────────────────────────────
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount)
}

// ── Date formatting ────────────────────────────────────────
export function formatDate(date: string | Date, fmt = 'dd MMM yyyy'): string {
  return format(new Date(date), fmt)
}

export function formatDateTime(date: string | Date): string {
  return format(new Date(date), 'dd MMM yyyy, h:mm a')
}

export function formatRelativeTime(date: string | Date): string {
  return formatDistanceToNow(new Date(date), { addSuffix: true })
}

// ── Address & String Helpers ──────────────────────────────
export function formatAddressString(addr: any): string {
  if (!addr) return 'Doorstep Location'
  if (typeof addr === 'string') return addr
  if (typeof addr === 'object') {
    const parts = [
      addr.address_line_1 || addr.line1 || addr.addressLine1,
      addr.address_line_2 || addr.line2 || addr.addressLine2,
      addr.landmark,
      addr.city,
      addr.postal_code || addr.pincode,
    ].filter(Boolean)
    return parts.length > 0 ? parts.join(', ') : 'Doorstep Location'
  }
  return String(addr)
}

export function getInitials(name: string): string {
  if (!name) return 'U'
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

// ── Status helpers ─────────────────────────────────────────
export function getPickupStatusColor(status: string): string {
  const map: Record<string, string> = {
    PENDING:    'bg-amber-100 text-amber-800',
    ASSIGNED:   'bg-blue-100 text-blue-800',
    ACCEPTED:   'bg-blue-100 text-blue-800',
    ON_THE_WAY: 'bg-purple-100 text-purple-800',
    ARRIVED:    'bg-indigo-100 text-indigo-800',
    COLLECTING: 'bg-violet-100 text-violet-800',
    COMPLETED:  'bg-green-100 text-green-800',
    CANCELLED:  'bg-gray-100 text-gray-600',
    MISSED:     'bg-red-100 text-red-800',
  }
  return map[status] ?? 'bg-gray-100 text-gray-600'
}

export function getPickupStatusLabel(status: string): string {
  const map: Record<string, string> = {
    PENDING:    'Pending',
    ASSIGNED:   'Assigned',
    ACCEPTED:   'Accepted',
    ON_THE_WAY: 'On The Way',
    ARRIVED:    'Arrived',
    COLLECTING: 'Collecting',
    COMPLETED:  'Completed',
    CANCELLED:  'Cancelled',
    MISSED:     'Missed',
  }
  return map[status] ?? status
}
