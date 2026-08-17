# 🌿 EcoCollect — Smart Garbage Collection & Waste Management SaaS Platform

![Platform Banner](https://img.shields.io/badge/Platform-EcoCollect-22c55e?style=for-the-badge&logo=leaf&logoColor=white)
![Next.js](https://img.shields.io/badge/Frontend-Next.js_14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/Language-TypeScript_5.0-3178C6?style=for-the-badge&logo=typescript)
![Node.js](https://img.shields.io/badge/Backend-Node.js_Express-339933?style=for-the-badge&logo=nodedotjs)
![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL_18-4169E1?style=for-the-badge&logo=postgresql)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

> **EcoCollect** is an enterprise-grade, production-ready Waste Management & Doorstep Garbage Collection SaaS platform. It connects **Households**, **Independent Waste Collectors**, and **Municipal Fleet Administrators** in a real-time, geofenced eco-system.

---

## 🌟 Executive Overview

Urban waste management faces major logistical challenges: inconsistent doorstep pickups, lack of real-time collector tracking, unoptimized routes, and opaque pricing.

**EcoCollect** solves this by delivering an end-to-end platform featuring:
- **On-Demand Doorstep Pickups**: Customers request single pickups or schedule bulk waste collection.
- **Daily Household Subscription Plans**: Automated 6-day doorstep daily collection with Admin-managed Weekly Off-Days (default: Wednesday).
- **Geofenced Driver Dispatch**: Collectors accept and complete daily tasks within custom operating radiuses (5 km to 20 km).
- **Real-Time Operations & Admin Control**: Comprehensive metrics on waste volume, collector verification, payments, and city-wide logistics.

---

## 👥 Three Specialized User Ecosystems

EcoCollect is built around three distinct, role-tailored web interfaces:

| User Portal | Target Audience | Key Features & Capabilities |
| :--- | :--- | :--- |
| 🏡 **Customer Portal** | Households, Commercial & Housing Societies | • 1-Click GPS location picker<br>• On-demand & scheduled pickup booking<br>• Household daily subscription calendar & Wednesday off notice<br>• E-Waste & recycling price calculator |
| 🚛 **Collector Portal** | Independent Waste Drivers & Fleet Drivers | • Geofenced task discovery within operating radius ($\le$ 10 km)<br>• Duty status toggle (`ONLINE` / `OFFLINE`) with real-time indicators<br>• Route navigation & task completion logging<br>• Daily earnings analytics & completed jobs tracker |
| 🛡️ **Admin Command Center** | Municipal Admins & Operations Managers | • City-wide pickup dispatch monitoring & live metrics<br>• **Weekly Off-Day Manager** (Sunday to Saturday day selector)<br>• Collector verification & performance monitoring<br>• Revenue analytics & MRR subscription management |

---

## 🛠️ Technology Stack

EcoCollect is engineered with modern, robust, and scalable industry technologies:

### 🎨 Frontend Architecture
- **Framework**: [Next.js 14](https://nextjs.org/) (App Router & React 18)
- **Styling & UI**: TailwindCSS, Vanilla CSS Design System with responsive flex layout safeguards
- **Icons**: Lucide React
- **State & Services**: Service-Repository pattern with asynchronous state synchronization

### ⚡ Backend Architecture
- **Runtime**: [Node.js](https://nodejs.org/) & [Express.js](https://expressjs.com/) with TypeScript
- **Database**: [PostgreSQL 18](https://www.postgresql.org/) with centralized connection pooling (`pg`)
- **Database Migrations**: `node-pg-migrate`
- **Security & Middleware**: Helmet, CORS, centralized Error Handling, and JWT authentication

> [!NOTE]
> **Microservice-Ready Data Architecture**: The backend database intentionally operates **without PostgreSQL Foreign Key constraints (`FOREIGN KEY` / `REFERENCES`)**. Entity relationships are logically managed at the Application/Service layer using indexed ID columns (`user_id`, `pickup_request_id`). This makes the system microservice-ready, sharding-friendly, and capable of high-throughput async processing.

---

## ✨ Key Platform Features

```
                                    +-----------------------+
                                    |   Admin Dashboard     |
                                    |  Weekly Off-Day Mgr   |
                                    +-----------+-----------+
                                                |
                      +-------------------------+-------------------------+
                      |                                                   |
          +-----------v-----------+                           +-----------v-----------+
          |    Customer Portal    |                           |    Collector Portal   |
          |  📍 Location Picker   |                           |  🟢 Duty Status       |
          |  📅 Daily Subscription|                           |  🚛 Task Dispatch     |
          +-----------------------+                           +-----------------------+
```

### 1. 🗓️ Admin-Managed Weekly Off-Day Policy
- Admins can configure the official **Weekly Off-Day** (e.g. Wednesday) for all daily household garbage subscriptions.
- Customer calendars and Collector dashboards automatically reflect the Weekly Off notice, pausing daily task dispatches on the designated off-day.

### 2. 📍 Geofenced Radius Task Discovery
- Collectors receive tasks filtered dynamically by their operating radius ($\le 5\text{ km}, 10\text{ km}, 15\text{ km}, 20\text{ km}$).
- Drivers view distance calculations (e.g., `1.2 km away`) and waste categories (`MIXED`, `DRY`, `E-WASTE`, `RECYCLABLES`).

### 3. 🗺️ Live GPS Location Picker
- Simplified onboarding with a single **"📍 Use Current Location"** button utilizing browser Geolocation APIs (`navigator.geolocation`).

---

## 📁 Repository Structure

```text
GarbageCollectProject/
├── frontend/                     # Next.js 14 Web Application
│   ├── app/                      # Next.js App Router pages
│   │   ├── (app)/                # Protected App routes
│   │   │   ├── admin/            # Admin Command Center
│   │   │   ├── collector/        # Collector Fleet Portal
│   │   │   └── app/              # Customer Portal & Daily Subscription Plan
│   │   ├── login/                # Authentication - Login
│   │   └── register/             # Onboarding & Role Selection Form
│   ├── components/               # Reusable UI Components
│   ├── services/                 # API & Mock Data Service layer
│   └── public/                   # Static assets & brand media
│
├── backend/                      # Production Node.js + Express + PostgreSQL API
│   ├── src/
│   │   ├── config/               # Database pool & environment config
│   │   ├── controllers/          # Express request handlers
│   │   ├── repositories/         # SQL Data Access Layer
│   │   ├── routes/               # REST API endpoints (/api/v1/)
│   │   ├── services/             # Core business logic
│   │   └── server.ts             # Server entrypoint with graceful shutdown
│   ├── migrations/               # Database Schema Migrations (001 to 011)
│   ├── .env.example              # Database credentials template
│   └── package.json              # Backend scripts & migration triggers
│
├── app.js                        # Single Page Prototype App
├── index.html                    # Lightweight HTML preview
├── design-system.css             # Vanilla CSS Token Design System
└── README.md                     # Root Project Documentation
```

---

## ⚡ Quick Start Guide

### Prerequisites
- **Node.js**: `v20.x` or higher
- **PostgreSQL**: `v18.x` running on `localhost:5432`

---

### 1. Frontend Setup (Next.js)

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

### 2. Backend Setup (Node.js & Express)

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Configure environment variables (.env)
cp .env.example .env
```

Ensure PostgreSQL service is running and create the local database:
```sql
CREATE DATABASE garbage_collector;
```

#### Run Database Migrations:
```bash
# Apply database schema migrations
npm run migrate:up

# Start backend development server
npm run dev
```
The API server will launch at [http://localhost:5000/api/v1/health](http://localhost:5000/api/v1/health).

---

## 🛡️ License

This project is licensed under the [MIT License](LICENSE).

---

<p center>
  Made with ❤️ for cleaner cities and sustainable waste management.
</p>
