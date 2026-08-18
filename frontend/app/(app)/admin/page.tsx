'use client'
import React, { useEffect, useState } from 'react'
import { dashboardService } from '@/services'
import { Card } from '@/components/ui'
import { formatCurrency } from '@/lib/utils'
import type { AdminDashboardStats } from '@/types'
import { Users, CalendarCheck, DollarSign, Package } from 'lucide-react'

export default function AdminOverviewPage() {
  const [stats, setStats] = useState<AdminDashboardStats | null>(null)

  useEffect(() => {
    dashboardService.getAdminStats().then(setStats)
  }, [])

  if (!stats) return <div className="p-8 text-center text-slate-400">Loading admin metrics...</div>

  const totalCustomers = stats.totalCustomers ?? (stats as any).totalUsers ?? 0
  const newCustomersThisMonth = stats.newCustomersThisMonth ?? 0
  const activeSubscriptions = stats.activeSubscriptions ?? 0
  const todayPickups = stats.todayPickups ?? 0
  const completedPickups = stats.completedPickups ?? 0
  const monthlyRevenue = stats.monthlyRevenue ?? (stats as any).totalRevenue ?? 0
  const wasteBreakdown = stats.wasteBreakdown || []
  const missedPickups = stats.missedPickups ?? 0
  const complaints = stats.complaints ?? 0

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Platform Overview</h1>
        <p className="text-sm text-slate-400">Real-time metrics, live operations, and revenue analytics.</p>
      </div>

      {/* 8 Stat Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-slate-800 border-slate-700 p-5 text-white">
          <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase">
            <span>Total Customers</span>
            <Users className="w-4 h-4 text-brand-400" />
          </div>
          <div className="text-3xl font-extrabold mt-2">{totalCustomers.toLocaleString()}</div>
          <div className="text-xs text-brand-400 mt-1 font-semibold">+{newCustomersThisMonth} this month</div>
        </Card>

        <Card className="bg-slate-800 border-slate-700 p-5 text-white">
          <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase">
            <span>Active Subscriptions</span>
            <CalendarCheck className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-3xl font-extrabold mt-2">{activeSubscriptions.toLocaleString()}</div>
          <div className="text-xs text-slate-400 mt-1">Active subscriptions</div>
        </Card>

        <Card className="bg-slate-800 border-slate-700 p-5 text-white">
          <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase">
            <span>Today's Pickups</span>
            <Package className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-3xl font-extrabold mt-2">{todayPickups.toLocaleString()}</div>
          <div className="text-xs text-green-400 mt-1 font-semibold">{completedPickups} completed</div>
        </Card>

        <Card className="bg-slate-800 border-slate-700 p-5 text-white">
          <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase">
            <span>Monthly Revenue</span>
            <DollarSign className="w-4 h-4 text-brand-400" />
          </div>
          <div className="text-3xl font-extrabold mt-2 text-brand-400">{formatCurrency(monthlyRevenue)}</div>
          <div className="text-xs text-brand-400 mt-1 font-semibold">Total Revenue</div>
        </Card>
      </div>

      {/* Waste breakdown and Operations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 bg-slate-800 border-slate-700 p-6 space-y-4 text-white">
          <h3 className="text-lg font-bold text-white">Waste Category Distribution</h3>
          <div className="space-y-3 pt-2">
            {wasteBreakdown.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-300">{item.category}</span>
                  <span className="text-slate-100 font-bold">{item.percentage}%</span>
                </div>
                <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${item.percentage}%`, backgroundColor: item.color }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="bg-slate-800 border-slate-700 p-6 space-y-4 text-white">
          <h3 className="text-lg font-bold text-white">System Alerts</h3>
          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300">
              ⚠️ {missedPickups} missed pickups flagged today.
            </div>
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300">
              ❗ {complaints} pending customer complaints.
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
