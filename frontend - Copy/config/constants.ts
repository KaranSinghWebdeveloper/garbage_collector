// ============================================================
// [BRAND NAME] — App Configuration & Constants
// ============================================================

export const APP_NAME = '[BRAND NAME]'
export const APP_TAGLINE = 'Your Waste. Picked Up. Made Simple.'
export const APP_DESCRIPTION =
  'Reliable doorstep waste collection, flexible pickups and responsible recycling — all from one simple platform.'

// ── Routes ───────────────────────────────────────────────────
export const ROUTES = {
  home:              '/',
  about:             '/about',
  howItWorks:        '/how-it-works',
  services:          '/services',
  dailyCollection:   '/daily-collection',
  onDemand:          '/on-demand',
  recycling:         '/recycling',
  pricing:           '/pricing',
  business:          '/business',
  collectors:        '/collectors',
  faq:               '/faq',
  contact:           '/contact',
  login:             '/login',
  register:          '/register',
  privacy:           '/privacy',
  terms:             '/terms',

  // Customer app
  app:               '/app',
  appPickups:        '/app/pickups',
  appDailyPlan:      '/app/daily-plan',
  appRecycle:        '/app/recycle',
  appPayments:       '/app/payments',
  appProfile:        '/app/profile',
  requestPickup:     '/app/request-pickup',
  tracking:          '/app/tracking',

  // Collector app
  collector:         '/collector',
  collectorJobs:     '/collector/jobs',
  collectorMap:      '/collector/map',
  collectorEarnings: '/collector/earnings',
  collectorProfile:  '/collector/profile',

  // Admin
  admin:             '/admin',
  adminCustomers:    '/admin/customers',
  adminCollectors:   '/admin/collectors',
  adminPickups:      '/admin/pickups',
  adminSubscriptions:'/admin/subscriptions',
  adminRecycling:    '/admin/recycling',
  adminPayments:     '/admin/payments',
  adminReports:      '/admin/reports',
  adminSettings:     '/admin/settings',
} as const

// ── Time slots ───────────────────────────────────────────────
export const TIME_SLOTS = [
  { id: 'morning',   label: 'Morning',   time: '6:00 AM – 10:00 AM', icon: '🌅' },
  { id: 'afternoon', label: 'Afternoon', time: '12:00 PM – 3:00 PM', icon: '☀️' },
  { id: 'evening',   label: 'Evening',   time: '5:00 PM – 8:00 PM',  icon: '🌆' },
] as const

// ── Plans ────────────────────────────────────────────────────
export const PLANS = [
  {
    id:              'essential',
    name:            'Essential',
    price:           199,
    description:     'Ideal for singles and couples',
    pickupsPerMonth: 26,
    features:        [
      '6 pickups per week',
      'Mixed household waste',
      'Email support',
      '1 saved address',
      'Standard 3-hr window',
    ],
    isPopular: false,
  },
  {
    id:              'standard',
    name:            'Standard',
    price:           299,
    description:     'Best for families',
    pickupsPerMonth: 30,
    features:        [
      'Daily pickups (Mon–Sat)',
      'Mixed & dry waste',
      'Priority support',
      '2 saved addresses',
      'Preferred 2-hr window',
      'Full pickup history',
    ],
    isPopular: true,
  },
  {
    id:              'family',
    name:            'Family',
    price:           399,
    description:     'Complete home care',
    pickupsPerMonth: 31,
    features:        [
      'Daily pickups (Mon–Sun)',
      'All waste types',
      '24/7 phone support',
      '3 saved addresses',
      'Fixed 1-hr slot',
      'Recycling collection',
      'Monthly impact report',
    ],
    isPopular: false,
  },
] as const

// ── Recycling materials ──────────────────────────────────────
export const RECYCLING_MATERIALS = [
  { id: 'plastic',   name: 'Plastic',   category: 'PLASTIC',   price: 12, unit: 'kg', icon: '🧴' },
  { id: 'paper',     name: 'Paper',     category: 'PAPER',     price: 8,  unit: 'kg', icon: '📄' },
  { id: 'metal',     name: 'Metal',     category: 'METAL',     price: 25, unit: 'kg', icon: '🔧' },
  { id: 'cardboard', name: 'Cardboard', category: 'CARDBOARD', price: 6,  unit: 'kg', icon: '📦' },
  { id: 'glass',     name: 'Glass',     category: 'GLASS',     price: 3,  unit: 'kg', icon: '🍾' },
  { id: 'ewaste',    name: 'E-Waste',   category: 'EWASTE',    price: 50, unit: 'kg', icon: '💻' },
] as const

// ── Waste types ──────────────────────────────────────────────
export const WASTE_TYPES = [
  { id: 'MIXED',     label: 'Mixed Waste', icon: '🗑️' },
  { id: 'DRY',       label: 'Dry Waste',   icon: '📦' },
  { id: 'WET',       label: 'Wet Waste',   icon: '🥬' },
  { id: 'PLASTIC',   label: 'Plastic',     icon: '🧴' },
  { id: 'PAPER',     label: 'Paper',       icon: '📄' },
  { id: 'METAL',     label: 'Metal',       icon: '🔧' },
  { id: 'GLASS',     label: 'Glass',       icon: '🍾' },
  { id: 'EWASTE',    label: 'E-Waste',     icon: '💻' },
  { id: 'OTHER',     label: 'Other',       icon: '📋' },
] as const

// ── Pickup quantities ────────────────────────────────────────
export const PICKUP_QUANTITIES = [
  { id: 'SMALL',  label: 'Small',  desc: '1–2 bags · ~5 kg',  icon: '🛍️' },
  { id: 'MEDIUM', label: 'Medium', desc: '3–5 bags · ~15 kg', icon: '📦' },
  { id: 'LARGE',  label: 'Large',  desc: '6+ bags · ~30 kg+', icon: '🚛' },
] as const

// ── Service fees ────────────────────────────────────────────
export const SERVICE_FEES: Record<string, number> = {
  SMALL:  49,
  MEDIUM: 69,
  LARGE:  99,
}

export const GST_RATE = 0.18 // 18%

// ── Demo users (mock auth) ───────────────────────────────────
export const DEMO_USERS = {
  customer: {
    email:    'customer@example.com',
    password: 'demo123',
    role:     'CUSTOMER',
  },
  collector: {
    email:    'collector@example.com',
    password: 'demo123',
    role:     'COLLECTOR',
  },
  admin: {
    email:    'admin@example.com',
    password: 'demo123',
    role:     'ADMIN',
  },
} as const

// ── Social proof ────────────────────────────────────────────
export const SOCIAL_PROOF = {
  customers:      '12,000+',
  rating:         '4.9',
  cities:         '3',
  collectors:     '2,400+',
  wasteCollected: '1.2M+ kg',
  recycled:       '340T',
} as const
