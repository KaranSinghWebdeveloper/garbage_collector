# 📋 FULL-STACK AUDIT & API CONTRACT MAPPING REPORT

**Project**: Garbage Collection & Waste Management SaaS Platform  
**Target**: Client-Approved Next.js Frontend $\leftrightarrow$ Modular Monolith Node.js/TypeScript PostgreSQL Backend  

---

## 1. Executive Summary & Audit Overview

### Frontend Architecture Audit
- **Framework**: Next.js 14+ (App Router), React 18, TypeScript, TailwindCSS, Lucide Icons.
- **Portals**:
  - `(marketing)`: Public Landing page (`/`), Features, Pricing, Contact.
  - `login` & `register`: User authentication pages with role-switching demo buttons.
  - `(app)/app`: **Customer Portal** (Home Dashboard, Request Pickup, Pickup History, Daily Plan, Recycle/Scrap, Payments, Profile/Addresses, Live Tracking).
  - `(app)/collector`: **Collector Portal** (Driver Dashboard, Assigned Jobs Feed, Live Navigation Map, Earnings Ledger, Vehicle Profile).
  - `(app)/admin`: **Admin Portal** (System Dashboard, User Management, Pickup Fleet Assignment, Waste Types Catalog, Operating Radius & Weekly Off Settings).
- **Current State**: Frontend uses mock data files (`frontend/mock/index.ts`) and static delay functions inside `frontend/services/`.

### Backend Architecture Audit
- **Framework**: Node.js, Express.js, TypeScript, PostgreSQL (Driver: `pg`), `node-pg-migrate`.
- **Database Rules**: **Zero Foreign Key constraints** (Logical UUID relationships indexed at repository layer).
- **Core Modules**: `auth`, `users`, `customer`, `addresses`, `waste-types`, `pickups`, `collectors`, `subscriptions`, `payments`, `recycling`, `notifications`, `admin`, `webhooks`.
- **Security & Docs**: JWT Access Token (`15m`) + Refresh Token (`7d`), Zod validation, Pino structured logging, Helmet, CORS, Swagger UI at `http://localhost:5000/api/docs`.

---

## 2. API Contract Mapping Matrix

| Frontend Feature / Screen | Frontend Action & Service Call | Required API Contract | Backend Route & Status | Action / Integration Strategy |
| :--- | :--- | :--- | :--- | :--- |
| **Login Page** (`/login`) | `authService.login(email, pass)` | `POST /api/v1/auth/login` | `POST /api/v1/auth/login` ✅ | Create centralized API Client & store Access/Refresh tokens in LocalStorage/Cookies |
| **Register Page** (`/register`) | `authService.register(data)` | `POST /api/v1/auth/register` | `POST /api/v1/auth/register` ✅ | Connect registration endpoint; default `role: 'CUSTOMER'` |
| **Customer Home Dashboard** (`/app`) | `dashboardService.getCustomerStats()` | `GET /api/v1/customer/dashboard` | `GET /api/v1/customer/dashboard` ✅ | Map metrics (`activeSubscription`, `nextPickup`, `totalWeightKg`, `ecoPoints`) |
| **Request Pickup** (`/app/request-pickup`) | `pickupService.createPickup(data)` | `POST /api/v1/customer/pickups` | `POST /api/v1/customer/pickups` ✅ | Send `address_id`, `scheduled_at`, `pickup_type`, `notes` |
| **Pickups History** (`/app/pickups`) | `pickupService.getPickups()` | `GET /api/v1/customer/pickups` | `GET /api/v1/customer/pickups` ✅ | Support backend pagination (`page`, `limit`, `status`) |
| **Live Driver Tracking** (`/app/tracking`) | `pickupService.getPickupById(id)` | `GET /api/v1/customer/tracking/:id` | `GET /api/v1/customer/tracking/:id` ✅ | Supply driver details, vehicle number & current GPS coordinates |
| **Daily Household Plan** (`/app/daily-plan`) | `subscriptionService.getSubscription()` | `GET /api/v1/customer/daily-plan` | `GET /api/v1/customer/daily-plan` ✅ | Return plan info, time slot, and weekly off day |
| **Subscribe to Daily Plan** (`/app/daily-plan`) | `subscriptionService.createSubscription()` | `POST /api/v1/customer/daily-plan/subscribe` | `POST /api/v1/customer/daily-plan/subscribe` ✅ | Create Razorpay subscription order & return checkout payload |
| **Pause/Resume Plan** (`/app/daily-plan`) | `subscriptionService.updateStatus()` | `PATCH /api/v1/customer/daily-plan/:id/pause` | `PATCH /api/v1/customer/daily-plan/:id/pause` ✅ | Update subscription status |
| **Recycle Scrap** (`/app/recycle`) | `recyclingService.createRequest()` | `POST /api/v1/customer/recycle/request` | `POST /api/v1/customer/recycle/request` ✅ | Submit scrap items (Paper, Plastic, Metal) |
| **Eco Points Ledger** (`/app/recycle`) | `recyclingService.getRequests()` | `GET /api/v1/customer/recycle/points` | `GET /api/v1/customer/recycle/points` ✅ | Return earned points & rewards catalog |
| **Customer Payments** (`/app/payments`) | `paymentService.getPayments()` | `GET /api/v1/customer/payments` | `GET /api/v1/customer/payments` ✅ | Display transaction ledger |
| **Pay Now** (`/app/payments`) | `paymentService.processPayment()` | `POST /api/v1/customer/payments/pay-now` | `POST /api/v1/customer/payments/pay-now` ✅ | Initiate payment transaction |
| **Customer Profile** (`/app/profile`) | `userService.getProfile()` | `GET /api/v1/customer/profile` | `GET /api/v1/customer/profile` ✅ | Load profile & doorstep addresses |
| **Address CRUD** (`/app/profile`) | `addressService.create()` | `POST /api/v1/customer/addresses` | `POST /api/v1/customer/addresses` ✅ | Add/delete doorstep addresses |
| **Notifications** | `notificationService.getNotifications()` | `GET /api/v1/customer/notifications` | `GET /api/v1/customer/notifications` ✅ | Render notification list & unread badge count |
| **Collector Dashboard** (`/collector`) | `dashboardService.getCollectorStats()` | `GET /api/v1/collector/dashboard` | `GET /api/v1/collector/dashboard` ✅ | Load driver stats & online status |
| **Collector Duty Toggle** (`/collector`) | `collectorService.updateStatus()` | `PATCH /api/v1/collector/availability` | `PATCH /api/v1/collector/availability` ✅ | Update `ONLINE` / `OFFLINE` status |
| **Collector Jobs Feed** (`/collector/jobs`) | `pickupService.getCollectorJobs()` | `GET /api/v1/collector/jobs` | `GET /api/v1/collector/jobs` ✅ | Assigned jobs & daily route tasks |
| **Collector Job Actions** (`/collector/jobs`) | `pickupService.updatePickupStatus()` | `POST /api/v1/collector/jobs/:id/[action]` | `POST /api/v1/collector/jobs/:id/[action]` ✅ | Accept $\to$ Start $\to$ Arrive $\to$ Complete |
| **Live GPS Broadcast** (`/collector/map`) | `collectorService.updateLocation()` | `PATCH /api/v1/collector/location` | `PATCH /api/v1/collector/location` ✅ | Update driver GPS `latitude`/`longitude` |
| **Collector Earnings** (`/collector/earnings`) | `paymentService.getCollectorEarnings()` | `GET /api/v1/collector/earnings` | `GET /api/v1/collector/earnings` ✅ | View daily/weekly total earnings & job count |
| **Admin Dashboard** (`/admin`) | `dashboardService.getAdminStats()` | `GET /api/v1/admin/dashboard` | `GET /api/v1/admin/dashboard` ✅ | Aggregated platform metrics |
| **Admin Settings: Weekly Off** (`/admin`) | `subscriptionService.setWeeklyOffDay()` | `PATCH /api/v1/admin/settings/weekly-off` | `PATCH /api/v1/admin/settings/weekly-off` ✅ | Update platform weekly off day (Wednesday) |
| **Admin Settings: Radius** (`/admin`) | `subscriptionService.setOperatingRadius()` | `PATCH /api/v1/admin/settings/operating-radius` | `PATCH /api/v1/admin/settings/operating-radius` ✅ | Update operating radius (km) |

---

## 3. Recommended Frontend Integration Architecture

We will create a centralized API Layer inside `frontend/lib/api/` without modifying the client-approved UI layouts:

```text
frontend/
└── lib/
    ├── api/
    │   ├── client.ts         # Centralized Fetch/Axios client with interceptors & Request-ID
    │   ├── config.ts         # Environment configuration (NEXT_PUBLIC_API_URL)
    │   ├── endpoints.ts      # API Route Constants
    │   └── interceptors.ts   # Automatic Token Refresh Queue & Error Handling
```

All functions inside `frontend/services/*.ts` will be updated to consume `apiClient` endpoints seamlessly, preserving exact component contracts!
