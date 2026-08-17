# Garbage Collection & Waste Management Platform — Production Backend API

High-performance, scalable, modular backend application built with **Node.js**, **Express.js**, **TypeScript**, and **PostgreSQL 18**.

---

## 🏗️ Architecture & Core Principles

This backend is designed as a **scalable modular monolith**:
- **Layered Architecture**: `Route → Controller → Service → Repository → PostgreSQL`
- **Zero Database Foreign Keys**: PostgreSQL foreign key constraints (`FOREIGN KEY` / `REFERENCES`) are intentionally omitted to allow seamless future microservice extraction, database sharding, and high-throughput async event processing. All entity relationships are logically managed at the application/service/repository layer using indexed relationship columns (`user_id`, `pickup_request_id`, etc.).
- **Centralized Connection Pool**: Single `pg.Pool` instance supporting connection limits, idle timeouts, and graceful shutdowns.
- **Atomic Transactions**: Reusable `withTransaction` helper managing PostgreSQL `BEGIN`, `COMMIT`, and `ROLLBACK` for multi-step data mutations.
- **Soft Deletions**: Important configuration and user entities preserve audit logs via `deleted_at TIMESTAMPTZ NULL`.
- **Financial Precision**: Monetary amounts use PostgreSQL `NUMERIC` types to avoid floating-point rounding errors.

---

## 📁 Directory Structure

```text
backend/
├── src/
│   ├── config/              # DB connection pool & env variable validation
│   ├── constants/           # HTTP status codes & standard error codes
│   ├── controllers/         # Express request/response handlers
│   ├── middlewares/         # Global error handler & 404 handler
│   ├── repositories/        # SQL queries & database access layer
│   ├── routes/              # Express API route declarations (/api/v1/)
│   ├── services/            # Core business logic & transaction handling
│   ├── types/               # TypeScript interfaces & domain enums
│   ├── utils/               # ApiResponse helpers, AppError, Transaction wrappers
│   ├── app.ts               # Express middleware & app configuration
│   └── server.ts            # Server listener & graceful shutdown handlers
│
├── migrations/              # Database migration files (node-pg-migrate)
│   ├── 001_create_users.js
│   ├── 002_create_addresses.js
│   ├── 003_create_waste_types.js
│   ├── 004_create_pickup_requests.js
│   ├── 005_create_pickup_request_items.js
│   ├── 006_create_collector_profiles.js
│   ├── 007_create_pickup_assignments.js
│   ├── 008_create_subscription_plans.js
│   ├── 009_create_subscriptions.js
│   ├── 010_create_payments.js
│   └── 011_create_notifications.js
│
├── .env                    # Local environment secrets (Git ignored)
├── .env.example            # Environment configuration template
├── package.json            # Project dependencies & migration scripts
├── tsconfig.json           # TypeScript configuration
├── eslint.config.js        # ESLint code quality configuration
├── .prettierrc             # Prettier code formatting rules
└── README.md               # Documentation
```

---

## 🗄️ Database Schema & Migration Summary

| # | Migration File | Primary Table | Purpose & Key Indexes |
|---|---|---|---|
| 001 | `001_create_users.js` | `users` | User accounts & roles (`CUSTOMER`, `COLLECTOR`, `ADMIN`). Unique filtered indexes on `email` & `phone`. |
| 002 | `002_create_addresses.js` | `addresses` | User doorstep addresses & GPS coordinates. Indexed on `user_id`, `(latitude, longitude)`. |
| 003 | `003_create_waste_types.js` | `waste_types` | Dynamic waste categories (Dry, Wet, E-Waste, Plastic). Unique index on `code`. |
| 004 | `004_create_pickup_requests.js` | `pickup_requests` | Core pickup orders (`REQUESTED`, `ASSIGNED`, `COLLECTED`). Indexed on `customer_id`, `status`, `scheduled_at`. |
| 005 | `005_create_pickup_request_items.js` | `pickup_request_items` | Quantity items per waste category. Indexed on `pickup_request_id`, `waste_type_id`. |
| 006 | `006_create_collector_profiles.js` | `collector_profiles` | Fleet driver metadata, vehicle details & rating. Unique index on `user_id` & `collector_code`. |
| 007 | `007_create_pickup_assignments.js` | `pickup_assignments` | Assignment attempt history per collector. Indexed on `pickup_request_id` & `collector_id`. |
| 008 | `008_create_subscription_plans.js` | `subscription_plans` | Recurring plans (Daily, Weekly, Monthly). Unique index on `code`. |
| 009 | `009_create_subscriptions.js` | `subscriptions` | Active household subscriptions. Indexed on `customer_id`, `status`, `next_pickup_at`. |
| 010 | `010_create_payments.js` | `payments` | Immutable transaction ledger for orders & plans. Indexed on `user_id`, `provider_transaction_id`, `payment_status`. |
| 011 | `011_create_notifications.js` | `notifications` | In-app alerts & payload notifications (`JSONB`). Indexed on `user_id`, `is_read`. |

---

## 🚀 Environment & Setup Instructions

### 1. Prerequisites
- **Node.js**: `v20.x` or higher
- **PostgreSQL**: `v18.x` running locally on port `5432`

### 2. Environment Configuration (`.env`)
Ensure PostgreSQL service is running and create the local database:
```sql
CREATE DATABASE garbage_collector;
```

Check `.env` parameters:
```env
NODE_ENV=development
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=garbage_collector
DB_USER=postgres
DB_PASSWORD=postgres
```

---

## ⚡ Database Migration Commands

Migrations are managed via `node-pg-migrate`. Migrations must be explicitly executed by the developer after reviewing the schema.

### 📌 Run All Pending Migrations (Up)
```bash
cd backend
npm run migrate:up
```

### ⏪ Rollback Last Migration (Down)
```bash
cd backend
npm run migrate:down
```

### 📊 Check Migration Status
```bash
cd backend
npm run migrate:status
```

---

## 🛠️ Development Commands

### Install Dependencies
```bash
cd backend
npm install
```

### Run Server in Development Mode
```bash
npm run dev
```

### Build for Production
```bash
npm run build
npm start
```
