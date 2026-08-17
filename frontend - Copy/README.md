# [BRAND NAME] — Modern Waste Collection, Recycling & Home-Care Platform

> **Production-Quality Responsive Web Platform built with Next.js 14 App Router, TypeScript & Tailwind CSS.**

---

## 🌟 Product Vision

Making household waste collection as easy as ordering any modern online service. Connecting customers, local waste collectors, and recycling partners.

### Core Value Proposition
- **Request On-Demand Pickup**: One-time collection for dry, wet, bulk or e-waste
- **Daily Collection Subscription**: Automatic doorstep morning waste pickup with 1-tap pause/resume
- **Recycling Marketplace**: Sell plastic, paper, metal, e-waste scrap at doorstep with instant payment
- **Multi-Role Portals**: Dedicated Web Apps for Customers, Collectors, and Admin Dashboard

---

## 🚀 Key Portals & Features Built

### 1. 🌐 Public Marketing Website (`/`)
- **Homepage (`/`)**: Hero with trust metrics, 4-step process, daily collection showcase, pricing cards, recycling scrap rates, eco stats
- **Services (`/services`, `/daily-collection`, `/on-demand`, `/recycling`)**: Dedicated feature landing pages
- **Business & Collectors (`/business`, `/collectors`)**: Commercial sales & collector partner recruitment
- **Company & Support (`/about`, `/how-it-works`, `/faq`, `/contact`)**: Brand story, FAQs, contact forms

### 2. 📱 Customer Web App (`/app`)
- **Dashboard (`/app`)**: Today's pickup card, collector tracking link, active subscription metrics, eco savings
- **Request Pickup (`/app/request-pickup`)**: 6-step responsive form (Category → Quantity → Address → Date/Slot → Review → Payment → Confirmation)
- **Daily Plan & Calendar (`/app/daily-plan`)**: 31-day interactive pickup completion calendar + pause/resume subscription
- **Recycle Marketplace (`/app/recycle`)**: Interactive scrap calculator and doorstep booking modal
- **Pickup History & Tracking (`/app/pickups`, `/app/tracking`)**: Real-time mock GPS tracking with live collector map & timeline
- **Payments & Profile (`/app/payments`, `/app/profile`)**: Transaction history and account settings

### 3. 🚛 Collector Web App (`/collector`)
- **Dashboard (`/collector`)**: Today's earnings, online status toggle, next pickup assignment
- **Jobs Queue (`/collector/jobs`)**: Status state machine transitions (`ASSIGNED` → `ON_THE_WAY` → `ARRIVED` → `COMPLETED`)
- **Route Navigation (`/collector/map`)**: GPS map route overview with Google Maps navigation link
- **Earnings & Profile (`/collector/earnings`, `/collector/profile`)**: Payout statement & identity verification audit

### 4. 🛠️ Admin Dashboard (`/admin`)
- **Overview (`/admin`)**: 8 KPI metric cards, waste distribution charts, system alert monitors
- **Customer & Collector Management (`/admin/customers`, `/admin/collectors`)**: Fleet management & customer directories
- **Dispatch & Auditing (`/admin/pickups`, `/admin/subscriptions`, `/admin/payments`, `/admin/reports`)**: Complete platform administration

---

## 📁 Architecture & Tech Stack

```text
frontend/
├── app/                      # Next.js 14 App Router
│   ├── (marketing)/          # Public marketing pages & layout
│   ├── (app)/
│   │   ├── app/              # Customer Web App
│   │   ├── collector/        # Collector Web App
│   │   └── admin/            # Admin Web Dashboard
│   ├── login/                # 1-Click Role Switch Login
│   ├── register/             # Account Registration
│   └── globals.css           # Global design tokens & Tailwind layers
├── components/
│   ├── ui/                   # Reusable Design System Components (Button, Card, Badge, Input, Modal, etc.)
│   ├── Navbar.tsx            # Responsive Marketing Header
│   └── Footer.tsx            # Marketing Footer
├── config/
│   └── constants.ts          # App routes, plans, prices, design tokens
├── lib/
│   └── utils.ts              # cn(), currency & date formatters
├── mock/
│   └── index.ts              # Realistic mock data & calendar generator
├── services/                 # Service Abstraction Layer (API-Ready)
│   ├── auth.service.ts
│   ├── pickup.service.ts
│   ├── subscription.service.ts
│   ├── payment.service.ts
│   ├── recycling.service.ts
│   ├── notification.service.ts
│   └── dashboard.service.ts
└── types/
    └── index.ts              # Strict TypeScript Interfaces
```

---

## ⚡ How To Run Locally

```bash
# Navigate to frontend folder
cd frontend

# Start Next.js development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 🔑 Demo Logins (1-Click Switchers on `/login`)
- **Customer Portal**: Click `Customer` button on `/login` or go to `http://localhost:3000/app`
- **Collector Portal**: Click `Collector` button on `/login` or go to `http://localhost:3000/collector`
- **Admin Dashboard**: Click `Admin` button on `/login` or go to `http://localhost:3000/admin`
