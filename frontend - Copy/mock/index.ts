// ============================================================
// [BRAND NAME] — Mock Data
// ============================================================
import type { Customer, Collector, Pickup, Subscription, DailySubscriptionTask, Payment, RecyclingRequest, Notification, Address, AdminDashboardStats, CustomerDashboardStats, CollectorDashboardStats } from '@/types'

// ── Admin Operating Radius & Weekly Off-Day Settings ──────────────────────
export let adminOperatingRadiusKm = 10
export let adminWeeklyOffDay = 'Wednesday'

export const setMockAdminOperatingRadiusKm = (radius: number) => {
  adminOperatingRadiusKm = radius
}

export const setMockAdminWeeklyOffDay = (day: string) => {
  adminWeeklyOffDay = day
}

// ── Mock Daily Subscription Tasks ─────────────────────────────
export const mockDailySubscriptionTasks: DailySubscriptionTask[] = [
  {
    id: 'dst-001',
    subscriptionId: 'sub-1',
    customerName: 'Priya Sharma',
    customerPhone: '+91 98765 43210',
    address: '304, Green Valley Apts, Andheri West, Mumbai',
    distanceKm: 1.2,
    timeSlot: '6:00 AM – 10:00 AM',
    planName: 'Standard Daily Plan',
    wasteType: 'MIXED',
    status: 'PENDING',
  },
  {
    id: 'dst-002',
    subscriptionId: 'sub-2',
    customerName: 'Rahul Khanna',
    customerPhone: '+91 87654 32109',
    address: '102, Lokhandwala Complex, Andheri W, Mumbai',
    distanceKm: 2.8,
    timeSlot: '6:00 AM – 10:00 AM',
    planName: 'Standard Daily Plan',
    wasteType: 'DRY',
    status: 'PENDING',
  },
  {
    id: 'dst-003',
    subscriptionId: 'sub-3',
    customerName: 'Ananya Mehta',
    customerPhone: '+91 76543 21098',
    address: '501, Juhu Tara Road, Juhu, Mumbai',
    distanceKm: 4.5,
    timeSlot: '7:00 AM – 11:00 AM',
    planName: 'Family Daily Plan',
    wasteType: 'MIXED',
    status: 'PENDING',
  },
  {
    id: 'dst-004',
    subscriptionId: 'sub-4',
    customerName: 'Suresh Bose',
    customerPhone: '+91 65432 10987',
    address: '12, Link Heights, Versova, Mumbai',
    distanceKm: 7.1,
    timeSlot: '8:00 AM – 12:00 PM',
    planName: 'Standard Daily Plan',
    wasteType: 'PLASTIC',
    status: 'PENDING',
  },
  {
    id: 'dst-005',
    subscriptionId: 'sub-5',
    customerName: 'Kavitha Rao',
    customerPhone: '+91 54321 09876',
    address: '402, Seven Bungalows, Versova, Mumbai',
    distanceKm: 9.4,
    timeSlot: '8:00 AM – 12:00 PM',
    planName: 'Essential Daily Plan',
    wasteType: 'MIXED',
    status: 'PENDING',
  },
  {
    id: 'dst-006',
    subscriptionId: 'sub-6',
    customerName: 'Arjun Tiwari',
    customerPhone: '+91 43210 98765',
    address: '204, Vile Parle West, Mumbai',
    distanceKm: 13.5,
    timeSlot: '9:00 AM – 1:00 PM',
    planName: 'Standard Daily Plan',
    wasteType: 'MIXED',
    status: 'PENDING',
  },
]

// ── Mock Addresses ────────────────────────────────────────
export const mockAddresses: Address[] = [
  { id: 'addr-1', userId: 'cust-1', label: 'Home', line1: '304, Green Valley Apartments', line2: 'Off Link Road', city: 'Mumbai', state: 'Maharashtra', pincode: '400058', lat: 19.1136, lng: 72.8697, isDefault: true },
  { id: 'addr-2', userId: 'cust-1', label: 'Office', line1: 'Floor 3, Infinity Tech Park', line2: 'BKC', city: 'Mumbai', state: 'Maharashtra', pincode: '400051', lat: 19.0607, lng: 72.8662, isDefault: false },
]

// ── Mock Customers ────────────────────────────────────────
export const mockCustomers: Customer[] = [
  { id: 'cust-1', email: 'customer@example.com', phone: '+91 98765 43210', name: 'Priya Sharma', role: 'CUSTOMER', addresses: mockAddresses, activeSubscriptionId: 'sub-1', createdAt: '2024-01-15T09:00:00Z', updatedAt: '2024-08-01T09:00:00Z' },
  { id: 'cust-2', email: 'rahul@example.com', phone: '+91 87654 32109', name: 'Rahul Khanna', role: 'CUSTOMER', addresses: [], createdAt: '2024-02-10T09:00:00Z', updatedAt: '2024-08-01T09:00:00Z' },
  { id: 'cust-3', email: 'ananya@example.com', phone: '+91 76543 21098', name: 'Ananya Mehta', role: 'CUSTOMER', addresses: [], createdAt: '2024-03-05T09:00:00Z', updatedAt: '2024-08-01T09:00:00Z' },
  { id: 'cust-4', email: 'suresh@example.com', phone: '+91 65432 10987', name: 'Suresh Bose', role: 'CUSTOMER', addresses: [], createdAt: '2024-01-20T09:00:00Z', updatedAt: '2024-08-01T09:00:00Z' },
]

// ── Mock Collectors ───────────────────────────────────────
export const mockCollectors: Collector[] = [
  { id: 'col-1', email: 'collector@example.com', phone: '+91 55566 77788', name: 'Ramesh Kumar', role: 'COLLECTOR', rating: 4.9, totalPickups: 218, isOnline: true, isVerified: true, serviceArea: ['Andheri West', 'Versova', 'Juhu'], workingHours: { start: '6:00 AM', end: '8:00 PM' }, wasteTypes: ['MIXED', 'DRY', 'WET', 'PLASTIC'], currentLat: 19.1180, currentLng: 72.8470, documents: { idVerified: true, addressVerified: true, bankVerified: true }, totalEarnings: 48240, createdAt: '2024-01-05T09:00:00Z', updatedAt: '2024-08-16T09:00:00Z' },
  { id: 'col-2', email: 'sureshp@example.com', phone: '+91 44455 66677', name: 'Suresh Patil', role: 'COLLECTOR', rating: 4.8, totalPickups: 185, isOnline: true, isVerified: true, serviceArea: ['Versova', 'Vile Parle'], workingHours: { start: '6:00 AM', end: '6:00 PM' }, wasteTypes: ['MIXED', 'DRY'], currentLat: 19.1300, currentLng: 72.8100, documents: { idVerified: true, addressVerified: true, bankVerified: true }, totalEarnings: 41800, createdAt: '2024-01-10T09:00:00Z', updatedAt: '2024-08-16T09:00:00Z' },
]

// ── Mock Pickups ──────────────────────────────────────────
export const mockPickups: Pickup[] = [
  { id: 'pu-001', customerId: 'cust-1', collectorId: 'col-1', collector: mockCollectors[0], wasteType: 'MIXED', quantity: 'MEDIUM', address: mockAddresses[0], scheduledDate: '2024-08-16', scheduledTimeSlot: '6:00 AM – 10:00 AM', status: 'ON_THE_WAY', serviceFee: 69, gst: 12.42, totalAmount: 81.42, createdAt: '2024-08-16T06:00:00Z', updatedAt: '2024-08-16T07:45:00Z' },
  { id: 'pu-002', customerId: 'cust-1', collectorId: 'col-2', collector: mockCollectors[1], wasteType: 'MIXED', quantity: 'MEDIUM', address: mockAddresses[0], scheduledDate: '2024-08-15', scheduledTimeSlot: '6:00 AM – 10:00 AM', status: 'COMPLETED', serviceFee: 0, gst: 0, totalAmount: 0, completedAt: '2024-08-15T08:45:00Z', subscriptionId: 'sub-1', createdAt: '2024-08-15T06:00:00Z', updatedAt: '2024-08-15T08:45:00Z' },
  { id: 'pu-003', customerId: 'cust-1', wasteType: 'MIXED', quantity: 'MEDIUM', address: mockAddresses[0], scheduledDate: '2024-08-14', scheduledTimeSlot: '6:00 AM – 10:00 AM', status: 'MISSED', serviceFee: 0, gst: 0, totalAmount: 0, subscriptionId: 'sub-1', createdAt: '2024-08-14T06:00:00Z', updatedAt: '2024-08-14T10:00:00Z' },
  { id: 'pu-004', customerId: 'cust-1', collectorId: 'col-2', collector: mockCollectors[1], wasteType: 'MIXED', quantity: 'MEDIUM', address: mockAddresses[0], scheduledDate: '2024-08-13', scheduledTimeSlot: '6:00 AM – 10:00 AM', status: 'COMPLETED', serviceFee: 0, gst: 0, totalAmount: 0, completedAt: '2024-08-13T09:15:00Z', subscriptionId: 'sub-1', createdAt: '2024-08-13T06:00:00Z', updatedAt: '2024-08-13T09:15:00Z' },
  { id: 'pu-005', customerId: 'cust-1', collectorId: 'col-1', collector: mockCollectors[0], wasteType: 'PLASTIC', quantity: 'SMALL', address: mockAddresses[0], scheduledDate: '2024-08-12', scheduledTimeSlot: '12:00 PM – 3:00 PM', status: 'COMPLETED', serviceFee: 49, gst: 8.82, totalAmount: 57.82, completedAt: '2024-08-12T14:30:00Z', createdAt: '2024-08-12T10:00:00Z', updatedAt: '2024-08-12T14:30:00Z' },
]

// ── Mock Subscriptions ────────────────────────────────────
export const mockSubscriptions: Subscription[] = [
  {
    id: 'sub-1',
    customerId: 'cust-1',
    planId: 'standard',
    plan: { id: 'standard', name: 'Standard', price: 299, frequency: 'DAILY', pickupsPerMonth: 26, wasteTypes: ['MIXED', 'DRY'], features: ['Daily pickups (Mon–Sat)', 'Priority support'], isPopular: true, description: 'Best for families' },
    status: 'ACTIVE',
    addressId: 'addr-1',
    address: mockAddresses[0],
    preferredTimeSlot: '6:00 AM – 10:00 AM',
    startDate: '2024-08-01',
    endDate: '2024-08-31',
    nextPickupDate: '2024-08-17',
    totalPickups: 26,
    completedPickups: 14,
    missedPickups: 1,
    completionRate: 93.3,
    renewsAt: '2024-09-01',
    createdAt: '2024-08-01T09:00:00Z',
    updatedAt: '2024-08-16T09:00:00Z',
  },
]

// ── Mock Payments ─────────────────────────────────────────
export const mockPayments: Payment[] = [
  { id: 'pay-001', customerId: 'cust-1', subscriptionId: 'sub-1', amount: 299, method: 'UPI', status: 'SUCCESS', description: 'Standard Plan – August 2024', transactionId: 'TXN4421', createdAt: '2024-08-01T09:00:00Z' },
  { id: 'pay-002', customerId: 'cust-1', pickupId: 'pu-005', amount: 57.82, method: 'CARD', status: 'SUCCESS', description: 'On-Demand Pickup – Plastic', transactionId: 'TXN4420', createdAt: '2024-08-12T10:00:00Z' },
  { id: 'pay-003', customerId: 'cust-1', subscriptionId: 'sub-1', amount: 299, method: 'UPI', status: 'SUCCESS', description: 'Standard Plan – July 2024', transactionId: 'TXN4380', createdAt: '2024-07-01T09:00:00Z' },
]

// ── Mock Recycling Requests ───────────────────────────────
export const mockRecyclingRequests: RecyclingRequest[] = [
  { id: 'rec-001', customerId: 'cust-1', materials: [{ materialId: 'paper', quantity: 2.4, estimatedValue: 19.2 }, { materialId: 'plastic', quantity: 0.8, estimatedValue: 9.6 }], addressId: 'addr-1', address: mockAddresses[0], scheduledDate: '2024-08-10', scheduledTimeSlot: '12:00 PM – 3:00 PM', status: 'COMPLETED', actualWeight: 3.1, finalValue: 43, paymentStatus: 'SUCCESS', createdAt: '2024-08-09T10:00:00Z' },
  { id: 'rec-002', customerId: 'cust-1', materials: [{ materialId: 'metal', quantity: 2.1, estimatedValue: 52.5 }], addressId: 'addr-1', address: mockAddresses[0], scheduledDate: '2024-07-18', scheduledTimeSlot: '6:00 AM – 10:00 AM', status: 'COMPLETED', actualWeight: 2.1, finalValue: 105, paymentStatus: 'SUCCESS', createdAt: '2024-07-17T10:00:00Z' },
]

// ── Mock Notifications ────────────────────────────────────
export const mockNotifications: Notification[] = [
  { id: 'notif-1', userId: 'cust-1', type: 'COLLECTOR_ASSIGNED', title: 'Collector Assigned', message: 'Ramesh Kumar has been assigned to your pickup today. ETA: 8:15 AM', isRead: false, pickupId: 'pu-001', createdAt: '2024-08-16T07:48:00Z' },
  { id: 'notif-2', userId: 'cust-1', type: 'PICKUP_COMPLETED', title: 'Pickup Completed', message: 'Your pickup on Aug 15 was completed successfully by Suresh Patil.', isRead: true, pickupId: 'pu-002', createdAt: '2024-08-15T08:45:00Z' },
  { id: 'notif-3', userId: 'cust-1', type: 'PAYMENT_SUCCESS', title: 'Payment Successful', message: 'Payment of ₹299 for Standard Plan – August received successfully.', isRead: true, createdAt: '2024-08-01T09:01:00Z' },
  { id: 'notif-4', userId: 'cust-1', type: 'PICKUP_MISSED', title: 'Pickup Missed', message: 'We are sorry, your pickup on Aug 14 was missed. We are looking into this.', isRead: true, pickupId: 'pu-003', createdAt: '2024-08-14T10:00:00Z' },
]

// ── Mock Customer Dashboard ───────────────────────────────
export const mockCustomerDashboard: CustomerDashboardStats = {
  totalPickups: 48,
  completedPickups: 45,
  missedPickups: 3,
  totalRecycled: 12.4,
  co2Saved: 6.2,
  activeSubscription: mockSubscriptions[0],
  upcomingPickup: mockPickups[0],
  recentPickups: mockPickups.slice(0, 5),
}

// ── Mock Collector Dashboard ──────────────────────────────
export const mockCollectorDashboard: CollectorDashboardStats = {
  todayJobs: 6,
  completedToday: 2,
  upcomingToday: 4,
  todayEarnings: 580,
  weekEarnings: 3240,
  monthEarnings: 12480,
  rating: 4.9,
  totalPickups: 218,
  nextPickup: mockPickups[0],
  todayRoute: mockPickups.slice(0, 4),
}

// ── Mock Admin Dashboard ──────────────────────────────────
export const mockAdminDashboard: AdminDashboardStats = {
  totalCustomers: 12483,
  newCustomersThisMonth: 243,
  activeSubscriptions: 8241,
  todayPickups: 1842,
  completedPickups: 1729,
  pendingPickups: 127,
  missedPickups: 18,
  activeCollectors: 2145,
  monthlyRevenue: 2460000,
  recyclingVolume: 4200,
  complaints: 18,
  customerGrowth: [
    { month: 'Mar', value: 7200 }, { month: 'Apr', value: 8100 }, { month: 'May', value: 8900 },
    { month: 'Jun', value: 9800 }, { month: 'Jul', value: 11200 }, { month: 'Aug', value: 12483 },
  ],
  revenueChart: [
    { month: 'Mar', value: 1420000 }, { month: 'Apr', value: 1680000 }, { month: 'May', value: 1920000 },
    { month: 'Jun', value: 2080000 }, { month: 'Jul', value: 2210000 }, { month: 'Aug', value: 2460000 },
  ],
  pickupVolumeChart: [
    { day: 'Mon', value: 1680 }, { day: 'Tue', value: 1820 }, { day: 'Wed', value: 1740 },
    { day: 'Thu', value: 1950 }, { day: 'Fri', value: 1842 }, { day: 'Sat', value: 1560 }, { day: 'Sun', value: 890 },
  ],
  wasteBreakdown: [
    { category: 'Mixed Waste', percentage: 42, color: '#22c55e' },
    { category: 'Dry Waste',   percentage: 28, color: '#f59e0b' },
    { category: 'Wet Waste',   percentage: 16, color: '#fb923c' },
    { category: 'Recyclables', percentage: 14, color: '#60a5fa' },
  ],
}

// ── All collectors for admin ──────────────────────────────
export const allMockCollectors: Collector[] = [
  ...mockCollectors,
  { id: 'col-3', email: 'vikram@example.com', phone: '+91 33344 55566', name: 'Vikram Singh', role: 'COLLECTOR', rating: 4.7, totalPickups: 142, isOnline: false, isVerified: true, serviceArea: ['Juhu', 'Vile Parle W'], workingHours: { start: '7:00 AM', end: '7:00 PM' }, wasteTypes: ['MIXED', 'DRY', 'PLASTIC'], documents: { idVerified: true, addressVerified: true, bankVerified: true }, totalEarnings: 31200, createdAt: '2024-02-01T09:00:00Z', updatedAt: '2024-08-16T09:00:00Z' },
  { id: 'col-4', email: 'arjund@example.com', phone: '+91 22233 44455', name: 'Arjun Desai', role: 'COLLECTOR', rating: 4.6, totalPickups: 98, isOnline: true, isVerified: false, serviceArea: ['Bandra West'], workingHours: { start: '6:00 AM', end: '8:00 PM' }, wasteTypes: ['MIXED'], documents: { idVerified: true, addressVerified: false, bankVerified: false }, totalEarnings: 22400, createdAt: '2024-04-01T09:00:00Z', updatedAt: '2024-08-16T09:00:00Z' },
]

// ── All customers for admin ───────────────────────────────
export const allMockCustomers: Customer[] = [
  ...mockCustomers,
  { id: 'cust-5', email: 'kavitha@example.com', phone: '+91 54321 09876', name: 'Kavitha Rao', role: 'CUSTOMER', addresses: [], createdAt: '2024-04-15T09:00:00Z', updatedAt: '2024-08-01T09:00:00Z' },
  { id: 'cust-6', email: 'arjunt@example.com', phone: '+91 43210 98765', name: 'Arjun Tiwari', role: 'CUSTOMER', addresses: [], activeSubscriptionId: undefined, createdAt: '2024-05-20T09:00:00Z', updatedAt: '2024-08-01T09:00:00Z' },
]

// ── Pickup calendar for subscription ─────────────────────
export interface CalendarDay { date: number; status: 'completed' | 'missed' | 'upcoming' | 'today' | 'no-service' | 'empty' }

export function generateCalendarDays(): CalendarDay[] {
  const days: CalendarDay[] = []
  const offset = 4 // August 2024 starts on Thursday
  const daysInMonth = 31
  const today = 16
  const noService = [4, 11, 18, 25] // Sundays
  const missed = [9]
  for (let i = 0; i < offset; i++) days.push({ date: 0, status: 'empty' })
  for (let d = 1; d <= daysInMonth; d++) {
    if (noService.includes(d)) days.push({ date: d, status: 'no-service' })
    else if (d === today) days.push({ date: d, status: 'today' })
    else if (missed.includes(d)) days.push({ date: d, status: 'missed' })
    else if (d < today) days.push({ date: d, status: 'completed' })
    else days.push({ date: d, status: 'upcoming' })
  }
  return days
}
