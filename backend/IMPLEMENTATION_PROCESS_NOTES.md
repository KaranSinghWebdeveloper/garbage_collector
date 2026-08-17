# 📝 Backend Architecture Implementation & Execution Process Notes

This document provides a comprehensive overview of the **Garbage Collection & Waste Management Platform Backend** architecture, module breakdown, workflow pipelines, and operational guidelines.

---

## 🏗️ 1. Architectural Design & Request Flow

The backend is built as a **Modular Monolith Architecture** designed for seamless future microservice extraction.

### Request Flow Pipeline
$$\text{HTTP Request} \longrightarrow \text{Express} \longrightarrow \text{Middlewares} \longrightarrow \text{Routes} \longrightarrow \text{Controllers} \longrightarrow \text{Validators} \longrightarrow \text{Services} \longrightarrow \text{Repositories} \longrightarrow \text{PostgreSQL}$$

- **Routes**: Declare endpoint paths and attach middleware stacks.
- **Controllers**: Thin request handlers mapping inputs and rendering responses.
- **Services**: Enforce domain logic, status workflow rules, and atomic database transactions.
- **Repositories**: Execute parameterized PostgreSQL SQL queries via connection pool (`pool.query`).
- **Validators**: Schema validation powered by Zod (`validateRequest(schema)`).
- **Middlewares**: Cross-cutting concerns (`pino-http`, `helmet`, `cors`, `rateLimit`, `requestId`, `authenticate`, `requireRole`).

---

## 🗄️ 2. Database & Data Integrity Strategy

1. **Zero Foreign Keys**: PostgreSQL `FOREIGN KEY` constraints are intentionally omitted to allow independent table scaling and microservices separation. Logical relationships (`user_id`, `customer_id`, `address_id`) are indexed and enforced at the Application/Service layer.
2. **UUID Primary Keys**: Generated via PostgreSQL native `DEFAULT gen_random_uuid()`.
3. **Timestamps**: All dates use UTC `TIMESTAMPTZ`.
4. **Soft Delete**: Auditable entities (`users`, `addresses`, `collector_profiles`, `subscription_plans`) retain history via `deleted_at TIMESTAMPTZ NULL`.
5. **Financial Amounts**: Financial numbers use `NUMERIC(10, 2)` to eliminate floating-point rounding errors.

---

## 📦 3. Complete Module & Route Implementation Guide

### 1️⃣ Authentication Module (`src/modules/auth`)
- `POST /api/v1/auth/register` — Public customer registration.
- `POST /api/v1/auth/login` — Issues access token (`15m`) & refresh token (`7d`).
- `POST /api/v1/auth/refresh` — Generates new access token.
- `POST /api/v1/auth/logout` — Ends user session.
- `GET /api/v1/auth/me` — Authenticated profile info.

### 2️⃣ Users Module (`src/modules/users`)
- `GET /api/v1/users/me` — Get profile.
- `PATCH /api/v1/users/me` — Update name/phone.

### 3️⃣ Address Module (`src/modules/addresses`)
- `GET /api/v1/addresses` — List user doorstep addresses.
- `POST /api/v1/addresses` — Add address with GPS coordinates.
- `GET /api/v1/addresses/:id` — Get address details.
- `DELETE /api/v1/addresses/:id` — Soft delete address.

### 4️⃣ Waste Types Module (`src/modules/waste-types`)
- `GET /api/v1/waste-types` — Active waste categories catalog (Dry, Wet, Plastic, E-Waste).

### 5️⃣ Pickup Requests Module (`src/modules/pickups`)
- `POST /api/v1/pickups` — Create doorstep pickup.
- `GET /api/v1/pickups` — List user's pickups with pagination & status filters.
- `GET /api/v1/pickups/:id` — Get pickup details.
- `POST /api/v1/pickups/:id/cancel` — Cancel pickup.
- **Collector Workflow Engine**:
  - `POST /api/v1/pickups/:id/accept` — Accept task.
  - `POST /api/v1/pickups/:id/reject` — Reject task.
  - `POST /api/v1/pickups/:id/start` — Start route (`ON_THE_WAY`).
  - `POST /api/v1/pickups/:id/arrive` — Arrive at location (`ARRIVED`).
  - `POST /api/v1/pickups/:id/complete` — Complete collection (`COLLECTED`).

### 6️⃣ Collector Module (`src/modules/collectors`)
- `GET /api/v1/collector/profile` — View driver profile & vehicle details.
- `PATCH /api/v1/collector/availability` — Toggle duty status (`ONLINE` / `OFFLINE`).
- `GET /api/v1/collector/pickups` — Collector assigned task feed.

### 7️⃣ Subscription Module (`src/modules/subscriptions`)
- `GET /api/v1/subscriptions/plans` — List active recurring plans.
- `POST /api/v1/subscriptions` — Create Razorpay recurring subscription order.
- `GET /api/v1/subscriptions` — View active subscriptions.
- `GET /api/v1/subscriptions/:id` — Subscription details.
- `POST /api/v1/subscriptions/:id/cancel` — Cancel subscription.
- `POST /api/v1/subscriptions/:id/pause` — Pause subscription.
- `POST /api/v1/subscriptions/:id/resume` — Resume subscription.

### 8️⃣ Payments & Provider Module (`src/modules/payments`)
- `GET /api/v1/payments` — View transaction history.
- `GET /api/v1/payments/:id` — Transaction details.
- **Provider Abstraction**: Decoupled `PaymentProvider` interface implemented by `RazorpayProvider` and `MockPaymentProvider`.

### 9️⃣ Razorpay Webhook Engine (`src/modules/payments/webhooks`)
- `POST /api/v1/webhooks/razorpay` — Webhook listener.
- **Raw Body Capture**: Captures raw request buffer for timing-safe HMAC SHA-256 signature verification.
- **Idempotency Engine**: Uses `payment_webhook_events` table indexed on `(provider, event_id)` to prevent duplicate event processing.

### 🔟 Notifications Module (`src/modules/notifications`)
- `GET /api/v1/notifications` — Notification feed.
- `PATCH /api/v1/notifications/:id/read` — Mark read.
- `PATCH /api/v1/notifications/read-all` — Mark all read.

### 11 Admin Module (`src/modules/admin`)
- `GET /api/v1/admin/users` — List platform users.
- `PATCH /api/v1/admin/users/:id/status` — Update user status.
- `POST /api/v1/admin/waste-types` — Add waste category.
- `DELETE /api/v1/admin/waste-types/:id` — Deactivate category.
- `POST /api/v1/admin/pickups/:id/assign` — Assign collector.

---

## ⚡ 4. Verification & Dev Commands

```bash
# Install dependencies
cd backend
npm install

# Run database dry run preview
npm run migrate:dry

# Apply all database migrations
npm run migrate:up

# Run automated Vitest test suite
npm run test

# Launch development server
npm run dev
```

- **Swagger Documentation**: [http://localhost:5000/api/docs](http://localhost:5000/api/docs)
- **Health Check**: [http://localhost:5000/health](http://localhost:5000/health)
