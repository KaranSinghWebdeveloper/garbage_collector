'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { dashboardService } from '@/services'
import { ROUTES } from '@/config/constants'
import { Card, Button, Badge, Skeleton } from '@/components/ui'
import { useAuth } from '@/context/AuthContext'
import type { CustomerDashboardStats } from '@/types'
import {
  MapPin,
  Clock,
  PlusCircle,
  Star,
  ArrowRight,
  TrendingUp,
} from 'lucide-react'

export default function CustomerDashboardPage() {
  const { user } = useAuth()
  const [stats, setStats] = useState<CustomerDashboardStats | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    dashboardService.getCustomerStats(user?.id).then(data => {
      setStats(data)
      setIsLoading(false)
    })
  }, [user])

  if (isLoading) {
    return (
      <div className="space-y-6 max-w-7xl mx-auto">
        <Skeleton className="h-28 w-full" />
        <Skeleton className="h-48 w-full" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
        </div>
      </div>
    )
  }

  const rawStats = stats as any
  const completedPickups = rawStats?.completedPickups ?? 0
  const totalPickups = rawStats?.totalPickups ?? 0
  const missedPickups = rawStats?.missedPickups ?? 0
  const completionPercentage = rawStats?.completionPercentage ?? 100
  const totalRecycled = rawStats?.totalRecycled ?? 0
  const co2Saved = rawStats?.co2Saved ?? 0
  const customerAddress = rawStats?.user?.address || 'Flat 402, Green Valley Apartments, Mumbai'
  const activeSub = rawStats?.activeSubscription
  const todayPickup = rawStats?.todayPickup

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
            Good morning, {user?.name || rawStats?.user?.name || 'Customer'} 👋
          </h1>
          <p className="text-sm text-gray-500 flex items-center gap-1.5 mt-1">
            <MapPin className="w-4 h-4 text-brand-600" /> {customerAddress}
          </p>
        </div>
        <Link href={ROUTES.requestPickup}>
          <Button variant="primary" size="lg" rightIcon={<PlusCircle className="w-5 h-5" />}>
            Request Pickup
          </Button>
        </Link>
      </div>

      {/* TODAY'S PICKUP MAIN CARD */}
      <Card className="bg-gradient-to-br from-brand-600 to-brand-800 text-white p-6 sm:p-8 relative overflow-hidden shadow-green-lg">
        <div className="relative z-10 space-y-6">
          <div className="flex items-center justify-between">
            <Badge className="bg-white/20 text-white border-white/30 text-xs uppercase tracking-wider font-bold">
              Today's Scheduled Pickup
            </Badge>
            <span className="text-xs font-semibold text-brand-100 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> Slot: {todayPickup?.slot || '07:00 AM – 09:00 AM'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div>
              <div className="text-3xl font-extrabold tracking-tight">
                {todayPickup?.title || 'Daily Household Plan Garbage Collection'}
              </div>
              <p className="text-brand-100 text-sm mt-1">
                {todayPickup ? 'Doorstep collection scheduled for your doorstep.' : 'Doorstep waste collection active for your registered address.'}
              </p>
            </div>

            {/* Daily Subscription Active Status Card */}
            {activeSub?.status === 'ACTIVE' ? (
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-400/20 text-emerald-300 font-extrabold flex items-center justify-center text-base border border-emerald-400/30">
                    ✓
                  </div>
                  <div>
                    <div className="text-sm font-bold flex items-center gap-2 text-white">
                      Subscription Active
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    </div>
                    <div className="text-xs text-brand-200">
                      Daily doorstep pickup enabled
                    </div>
                  </div>
                </div>
                <Link href={ROUTES.appDailyPlan}>
                  <Button size="sm" className="bg-white text-brand-900 hover:bg-brand-50 text-xs font-bold shadow-xs">
                    View Calendar
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-amber-400/20 text-amber-300 font-extrabold flex items-center justify-center text-base border border-amber-400/30">
                    !
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Plan Inactive</div>
                    <div className="text-xs text-brand-200">Subscribe for daily collection</div>
                  </div>
                </div>
                <Link href={ROUTES.appDailyPlan}>
                  <Button size="sm" className="bg-white text-brand-900 hover:bg-brand-50 text-xs font-bold shadow-xs">
                    Subscribe Now
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* THREE PRIMARY ACTION CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link href={ROUTES.requestPickup}>
          <Card hoverable className="p-6 border-l-4 border-l-brand-500 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-xl">
              📦
            </div>
            <h3 className="text-lg font-bold text-gray-900">Request One-Time Pickup</h3>
            <p className="text-xs text-gray-500">Book on-demand collection for dry, wet, bulk or e-waste.</p>
            <div className="text-xs font-bold text-brand-600 flex items-center gap-1 pt-1">
              Book Now <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Card>
        </Link>

        <Link href={ROUTES.appDailyPlan}>
          <Card hoverable className="p-6 border-l-4 border-l-blue-500 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xl">
              📅
            </div>
            <h3 className="text-lg font-bold text-gray-900">Daily Subscription</h3>
            <p className="text-xs text-gray-500">Manage your daily doorstep plan, pause dates, or renew.</p>
            <div className="text-xs font-bold text-blue-600 flex items-center gap-1 pt-1">
              View Calendar <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Card>
        </Link>

        <Link href={ROUTES.appRecycle}>
          <Card hoverable className="p-6 border-l-4 border-l-purple-500 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold text-xl">
              ♻️
            </div>
            <h3 className="text-lg font-bold text-gray-900">Sell Recyclable Scrap</h3>
            <p className="text-xs text-gray-500">Convert plastic, paper, metal scrap into instant doorstep cash.</p>
            <div className="text-xs font-bold text-purple-600 flex items-center gap-1 pt-1">
              Check Rates <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Card>
        </Link>
      </div>

      {/* SUBSCRIPTION & IMPACT STATS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Subscription Overview */}
        <Card className="lg:col-span-2 p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <div>
              <h3 className="text-lg font-bold text-gray-900">{activeSub?.planName || 'Standard Daily Plan (Mon–Sat)'}</h3>
              <p className="text-xs text-gray-500">Daily Household Waste Doorstep Collection</p>
            </div>
            <Badge variant="success">{activeSub?.status || 'Active'}</Badge>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div className="bg-gray-50 p-3.5 rounded-xl">
              <div className="text-2xl font-extrabold text-gray-900">{totalPickups}</div>
              <div className="text-[11px] text-gray-500 font-medium mt-0.5">Total Pickups</div>
            </div>
            <div className="bg-brand-50 p-3.5 rounded-xl">
              <div className="text-2xl font-extrabold text-brand-700">{completedPickups}</div>
              <div className="text-[11px] text-brand-800 font-medium mt-0.5">Completed</div>
            </div>
            <div className="bg-amber-50 p-3.5 rounded-xl">
              <div className="text-2xl font-extrabold text-amber-700">{missedPickups}</div>
              <div className="text-[11px] text-amber-800 font-medium mt-0.5">Missed</div>
            </div>
            <div className="bg-blue-50 p-3.5 rounded-xl">
              <div className="text-2xl font-extrabold text-blue-700">{completionPercentage}%</div>
              <div className="text-[11px] text-blue-800 font-medium mt-0.5">Completion</div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="text-xs text-gray-500">
              Renews automatically on <span className="font-bold text-gray-800">{activeSub?.renewsAt || 'Sep 1, 2026'}</span>
            </div>
            <Link href={ROUTES.appDailyPlan}>
              <Button variant="outline" size="sm">
                Manage Plan
              </Button>
            </Link>
          </div>
        </Card>

        {/* Eco Impact */}
        <Card className="p-6 space-y-4 bg-gradient-to-br from-slate-900 to-gray-900 text-white">
          <div className="flex items-center gap-2 text-xs font-bold text-brand-400 uppercase tracking-wider">
            <TrendingUp className="w-4 h-4" /> Your Environmental Impact
          </div>
          <div className="space-y-4 pt-2">
            <div>
              <div className="text-3xl font-extrabold text-white">{totalRecycled} kg</div>
              <div className="text-xs text-gray-400">Total Scrap Recycled</div>
            </div>
            <div className="border-t border-gray-800 pt-4">
              <div className="text-3xl font-extrabold text-brand-400">{co2Saved} kg</div>
              <div className="text-xs text-gray-400">CO₂ Emissions Prevented</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
