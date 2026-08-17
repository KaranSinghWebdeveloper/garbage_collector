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
    ON_THE_WAY: 'On the Way',
    ARRIVED:    'Arrived',
    COLLECTING: 'Collecting',
    COMPLETED:  'Completed',
    CANCELLED:  'Cancelled',
    MISSED:     'Missed',
  }
  return map[status] ?? status
}

export function getSubscriptionStatusColor(status: string): string {
  const map: Record<string, string> = {
    ACTIVE:        'bg-green-100 text-green-800',
    PAUSED:        'bg-amber-100 text-amber-800',
    CANCELLED:     'bg-red-100 text-red-800',
    EXPIRED:       'bg-gray-100 text-gray-600',
    PAYMENT_FAILED:'bg-red-100 text-red-800',
  }
  return map[status] ?? 'bg-gray-100 text-gray-600'
}

// ── Waste category helpers ─────────────────────────────────
export function getWasteIcon(category: string): string {
  const map: Record<string, string> = {
    MIXED:    '🗑️',
    DRY:      '📦',
    WET:      '🥬',
    PLASTIC:  '🧴',
    PAPER:    '📄',
    CARDBOARD:'📦',
    METAL:    '🔧',
    GLASS:    '🍾',
    EWASTE:   '💻',
    OTHER:    '📋',
  }
  return map[category] ?? '🗑️'
}

export function getWasteLabel(category: string): string {
  const map: Record<string, string> = {
    MIXED:    'Mixed Waste',
    DRY:      'Dry Waste',
    WET:      'Wet Waste',
    PLASTIC:  'Plastic',
    PAPER:    'Paper',
    CARDBOARD:'Cardboard',
    METAL:    'Metal',
    GLASS:    'Glass',
    EWASTE:   'E-Waste',
    OTHER:    'Other',
  }
  return map[category] ?? category
}

// ── Quantity helpers ───────────────────────────────────────
export function getQuantityLabel(quantity: string): string {
  const map: Record<string, string> = {
    SMALL:  'Small (~5 kg)',
    MEDIUM: 'Medium (~15 kg)',
    LARGE:  'Large (~30+ kg)',
  }
  return map[quantity] ?? quantity
}

// ── ID generators ──────────────────────────────────────────
export function generateId(): string {
  return Math.random().toString(36).slice(2, 11).toUpperCase()
}

// ── Delay (mock async) ─────────────────────────────────────
export function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

// ── Initials ───────────────────────────────────────────────
export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

// ── Truncate ───────────────────────────────────────────────
export function truncate(str: string, length: number): string {
  if (str.length <= length) return str
  return str.slice(0, length) + '...'
}
