// ============================================================
// [BRAND NAME] — Core TypeScript Types
// ============================================================

// ── Enums ────────────────────────────────────────────────────
export type UserRole = 'CUSTOMER' | 'COLLECTOR' | 'ADMIN'

export type PickupStatus =
  | 'PENDING'
  | 'ASSIGNED'
  | 'ACCEPTED'
  | 'ON_THE_WAY'
  | 'ARRIVED'
  | 'COLLECTING'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'MISSED'

export type SubscriptionStatus = 'ACTIVE' | 'PAUSED' | 'CANCELLED' | 'EXPIRED' | 'PAYMENT_FAILED'

export type PickupFrequency = 'DAILY' | 'WEEKLY' | 'CUSTOM'

export type WasteCategory =
  | 'MIXED'
  | 'DRY'
  | 'WET'
  | 'PLASTIC'
  | 'PAPER'
  | 'CARDBOARD'
  | 'METAL'
  | 'GLASS'
  | 'EWASTE'
  | 'OTHER'

export type PickupQuantity = 'SMALL' | 'MEDIUM' | 'LARGE'

export type PaymentStatus = 'PENDING' | 'SUCCESS' | 'FAILED' | 'REFUNDED'

export type PaymentMethod = 'UPI' | 'CARD' | 'NET_BANKING' | 'WALLET' | 'CASH'

export type RecyclingRequestStatus = 'PENDING' | 'SCHEDULED' | 'COMPLETED' | 'CANCELLED'

export type NotificationType =
  | 'PICKUP_SCHEDULED'
  | 'COLLECTOR_ASSIGNED'
  | 'COLLECTOR_ARRIVING'
  | 'PICKUP_COMPLETED'
  | 'PICKUP_MISSED'
  | 'SUBSCRIPTION_RENEWAL'
  | 'PAYMENT_SUCCESS'
  | 'PAYMENT_FAILED'
  | 'NEW_JOB'
  | 'ROUTE_UPDATE'
  | 'SYSTEM_ALERT'

// ── User ─────────────────────────────────────────────────────
export interface User {
  id: string
  email: string
  phone: string
  name: string
  role: UserRole
  avatar?: string
  createdAt: string
  updatedAt: string
}

// ── Address ──────────────────────────────────────────────────
export interface Address {
  id: string
  userId: string
  label: string // 'Home', 'Office', etc.
  line1: string
  line2?: string
  city: string
  state: string
  pincode: string
  lat?: number
  lng?: number
  isDefault: boolean
}

export type { LocationData } from '../components/ui/LocationPicker'

// ── Customer ─────────────────────────────────────────────────
export interface Customer extends User {
  role: 'CUSTOMER'
  addresses: Address[]
  activeSubscriptionId?: string
}

// ── Collector ────────────────────────────────────────────────
export interface Collector extends User {
  role: 'COLLECTOR'
  rating: number
  totalPickups: number
  isOnline: boolean
  isVerified: boolean
  serviceArea: string[]
  workingHours: { start: string; end: string }
  wasteTypes: WasteCategory[]
  currentLat?: number
  currentLng?: number
  documents: {
    idVerified: boolean
    addressVerified: boolean
    bankVerified: boolean
  }
  totalEarnings: number
}

// ── Pickup ───────────────────────────────────────────────────
export interface Pickup {
  id: string
  customerId: string
  collectorId?: string
  collector?: Collector
  customer?: Customer
  wasteType: WasteCategory
  quantity: PickupQuantity
  photoUrl?: string
  address: Address
  scheduledDate: string
  scheduledTimeSlot: string // '6:00 AM - 10:00 AM'
  status: PickupStatus
  notes?: string
  actualWeight?: number
  serviceFee: number
  gst: number
  totalAmount: number
  completedAt?: string
  cancelledAt?: string
  subscriptionId?: string
  rating?: number
  createdAt: string
  updatedAt: string
}

// ── Subscription ─────────────────────────────────────────────
export interface Plan {
  id: string
  name: string // 'Essential', 'Standard', 'Family'
  price: number
  frequency: PickupFrequency
  pickupsPerMonth: number
  wasteTypes: WasteCategory[]
  features: string[]
  isPopular?: boolean
  description: string
}

export interface Subscription {
  id: string
  customerId: string
  planId: string
  plan: Plan
  status: SubscriptionStatus
  addressId: string
  address: Address
  preferredTimeSlot: string
  startDate: string
  endDate: string
  nextPickupDate: string
  totalPickups: number
  completedPickups: number
  missedPickups: number
  completionRate: number
  renewsAt: string
  createdAt: string
  updatedAt: string
}

export interface DailySubscriptionTask {
  id: string
  subscriptionId: string
  customerName: string
  customerPhone: string
  address: string
  distanceKm: number
  timeSlot: string
  planName: string
  wasteType: WasteCategory
  status: 'PENDING' | 'COMPLETED'
  completedAt?: string
  completedByCollectorName?: string
}

// ── Payment ──────────────────────────────────────────────────
export interface Payment {
  id: string
  customerId: string
  pickupId?: string
  subscriptionId?: string
  amount: number
  method: PaymentMethod
  status: PaymentStatus
  description: string
  transactionId?: string
  createdAt: string
}

// ── Recycling ────────────────────────────────────────────────
export interface RecyclingMaterial {
  id: string
  name: string
  category: WasteCategory
  indicativePrice: number // per kg
  unit: string
  icon: string
}

export interface RecyclingRequest {
  id: string
  customerId: string
  materials: { materialId: string; quantity: number; estimatedValue: number }[]
  photoUrl?: string
  addressId: string
  address: Address
  scheduledDate: string
  scheduledTimeSlot: string
  status: RecyclingRequestStatus
  actualWeight?: number
  finalValue?: number
  paymentStatus?: PaymentStatus
  createdAt: string
}

// ── Notification ─────────────────────────────────────────────
export interface Notification {
  id: string
  userId: string
  type: NotificationType
  title: string
  message: string
  isRead: boolean
  pickupId?: string
  createdAt: string
}

// ── Rating ───────────────────────────────────────────────────
export interface Rating {
  id: string
  pickupId: string
  customerId: string
  collectorId: string
  score: number // 1-5
  comment?: string
  createdAt: string
}

// ── Dashboard Stats ──────────────────────────────────────────
export interface CustomerDashboardStats {
  totalPickups: number
  completedPickups: number
  missedPickups: number
  totalRecycled: number // kg
  co2Saved: number // kg
  activeSubscription?: Subscription
  upcomingPickup?: Pickup
  recentPickups: Pickup[]
}

export interface CollectorDashboardStats {
  todayJobs: number
  completedToday: number
  upcomingToday: number
  todayEarnings: number
  weekEarnings: number
  monthEarnings: number
  rating: number
  totalPickups: number
  nextPickup?: Pickup
  todayRoute: Pickup[]
}

export interface AdminDashboardStats {
  totalCustomers: number
  newCustomersThisMonth: number
  activeSubscriptions: number
  todayPickups: number
  completedPickups: number
  pendingPickups: number
  missedPickups: number
  activeCollectors: number
  monthlyRevenue: number
  recyclingVolume: number
  complaints: number
  customerGrowth: { month: string; value: number }[]
  revenueChart: { month: string; value: number }[]
  pickupVolumeChart: { day: string; value: number }[]
  wasteBreakdown: { category: string; percentage: number; color: string }[]
}

// ── Auth ─────────────────────────────────────────────────────
export interface LoginCredentials {
  email: string
  password: string
}

export interface AuthUser {
  user: User
  token: string
}

// ── API Response ─────────────────────────────────────────────
export interface ApiResponse<T> {
  data: T
  message: string
  success: boolean
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}
