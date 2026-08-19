'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { dashboardService, subscriptionService } from '@/services'
import { useAuth } from '@/context/AuthContext'
import { ROUTES } from '@/config/constants'
import { Card, Button, Badge } from '@/components/ui'
import { formatAddressString } from '@/lib/utils'
import type { CollectorDashboardStats, DailySubscriptionTask } from '@/types'
import { CheckCircle2, MapPin, Navigation, Clock, ShieldCheck, RefreshCw, UserCheck } from 'lucide-react'

function isDone(status: string) {
  return status === 'COMPLETED' || status === 'COLLECTED'
}

export default function CollectorDashboardPage() {
  const { user } = useAuth()
  const [stats, setStats] = useState<CollectorDashboardStats | null>(null)
  const [radiusKm, setRadiusKm] = useState<number>(10)
  const [weeklyOffDay, setWeeklyOffDay] = useState<string>('Wednesday')
  const [dailyTasks, setDailyTasks] = useState<DailySubscriptionTask[]>([])
  const [isSubmitting, setIsSubmitting] = useState<string | null>(null)
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const loadData = async () => {
    setIsLoading(true)
    try {
      const s = await dashboardService.getCollectorStats()
      const r = await subscriptionService.getOperatingRadius()
      const off = await subscriptionService.getWeeklyOffDay()
      const tasks = await subscriptionService.getDailySubscriptionTasks(r)
      setStats(s)
      setRadiusKm(r)
      setWeeklyOffDay(off)
      setDailyTasks(tasks)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleCompleteDailyTask = async (taskId: string, customerName: string) => {
    setIsSubmitting(taskId)
    try {
      const collectorName = user?.name || 'Collector'
      await subscriptionService.completeDailyTask(taskId, collectorName)
      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

      // Optimistically mark as completed in UI
      setDailyTasks(prev =>
        prev.map(t =>
          t.id === taskId
            ? { ...t, status: 'COMPLETED', completedAt: timeStr, completedByCollectorName: collectorName }
            : t
        )
      )

      // Refresh stats from DB
      const updatedStats = await dashboardService.getCollectorStats()
      setStats(updatedStats)

      setToastMessage(`✓ Marked daily pickup for ${customerName} as completed!`)
      setTimeout(() => setToastMessage(null), 4000)
    } catch (err: any) {
      setToastMessage(`✗ Failed to mark complete: ${err?.message || 'Please try again'}`)
      setTimeout(() => setToastMessage(null), 4000)
    } finally {
      setIsSubmitting(null)
    }
  }

  const driverName = user?.name || 'Collector'
  // Derive counts from actual task list (already normalized by subscription.service)
  const completedTasks = dailyTasks.filter(t => isDone(t.status))
  const pendingTasks = dailyTasks.filter(t => !isDone(t.status))
  const completedCount = completedTasks.length
  const pendingCount = pendingTasks.length
  // Earnings: use backend stats if available, else calculate from tasks
  const todayEarnings = stats?.todayEarnings ?? (completedCount * 80)

  if (isLoading && !stats) {
    return (
      <div className="p-12 text-center space-y-3">
        <div className="w-8 h-8 border-4 border-brand-600 border-t-transparent rounded-full animate-spin mx-auto" />
        <div className="text-sm text-gray-500 font-semibold">Loading collector dashboard &amp; route tasks...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12 font-sans">
      {/* Toast Notification */}
      {toastMessage && (
        <div className={`fixed top-20 right-4 z-50 px-5 py-3 rounded-xl shadow-xl font-bold flex items-center gap-2 text-sm ${toastMessage.startsWith('✗') ? 'bg-red-600 text-white' : 'bg-brand-700 text-white animate-bounce'}`}>
          <CheckCircle2 className="w-5 h-5 text-green-300" />
          {toastMessage}
        </div>
      )}

      {/* Driver Greeting Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-gray-900">Good day, {driverName} 🚛</h1>
            <Badge variant="success">DUTY ONLINE</Badge>
          </div>
          <p className="text-xs text-gray-500 flex items-center gap-1.5 mt-1">
            <ShieldCheck className="w-4 h-4 text-brand-600" /> Verified Collector · Fleet Area Coverage
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-brand-50 px-4 py-2 rounded-xl border border-brand-200 text-xs font-bold text-brand-900">
            <MapPin className="w-4 h-4 text-brand-600" />
            <span>Area Radius: <span className="text-brand-700 text-sm font-extrabold">{radiusKm} km</span></span>
          </div>

          <Link href={ROUTES.collectorProfile}>
            <Button variant="outline" size="sm" leftIcon={<UserCheck className="w-4 h-4" />}>
              Profile Settings
            </Button>
          </Link>
        </div>
      </div>

      {/* Metrics Grid — purely from dailyTasks (real DB data) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card className="p-4 text-center border border-gray-200 shadow-xs">
          <div className="text-2xl font-extrabold text-gray-900">{dailyTasks.length}</div>
          <div className="text-xs text-gray-500 font-semibold mt-1">Total Plan Tasks (≤{radiusKm}km)</div>
        </Card>
        <Card className="p-4 text-center bg-green-50 border-green-200 shadow-xs">
          <div className="text-2xl font-extrabold text-green-700">{completedCount}</div>
          <div className="text-xs text-green-800 font-semibold mt-1">Completed Pickups</div>
        </Card>
        <Card className="p-4 text-center bg-amber-50 border-amber-200 shadow-xs">
          <div className="text-2xl font-extrabold text-amber-700">{pendingCount}</div>
          <div className="text-xs text-amber-800 font-semibold mt-1">Pending Doorsteps</div>
        </Card>
        <Card className="p-4 text-center bg-brand-50 border-brand-200 shadow-xs">
          <div className="text-2xl font-extrabold text-brand-700">₹{todayEarnings}</div>
          <div className="text-xs text-brand-800 font-semibold mt-1">Today&apos;s Earnings</div>
        </Card>
      </div>

      {/* 📍 DAILY SUBSCRIPTION PLAN TASKS */}
      <Card className="p-6 space-y-5 border-2 border-brand-500 bg-gradient-to-b from-white to-brand-50/20 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-extrabold text-gray-900">📍 Daily Subscription Plan Tasks</h2>
              <Badge variant="brand">{radiusKm} KM RADIUS</Badge>
            </div>
            <p className="text-xs text-gray-600 mt-1">
              Active household daily collection locations within <span className="font-bold text-gray-800">{radiusKm} km</span>. Accept and mark complete upon arrival.
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={loadData} leftIcon={<RefreshCw className="w-4 h-4" />}>
            Refresh Tasks
          </Button>
        </div>

        {/* Weekly Off-Day Notice */}
        <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 flex items-center justify-between font-medium">
          <span className="flex items-center gap-2">
            <span>🗓️</span>
            <span>
              Weekly Off-Day Config: <strong className="text-amber-950 font-bold">{weeklyOffDay}</strong> is set as the Weekly Off-Day for all daily subscription plans.
            </span>
          </span>
          <Badge variant="warning" className="text-[10px] uppercase font-bold">
            Every {weeklyOffDay}
          </Badge>
        </div>

        {dailyTasks.length === 0 ? (
          <div className="p-8 text-center space-y-2">
            <div className="text-4xl">🎉</div>
            <div className="text-gray-600 font-semibold text-sm">All daily pickups complete or no active requests!</div>
            <div className="text-gray-400 text-xs">No pending daily subscription households found within {radiusKm} km.</div>
          </div>
        ) : (
          <div className="space-y-4">
            {dailyTasks.map(task => (
              <div
                key={task.id}
                className={`p-4 rounded-xl border-2 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isDone(task.status) ? 'bg-green-50/60 border-green-200' : 'bg-white border-gray-200 hover:border-brand-400 shadow-sm'
                }`}
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-gray-900 text-base">{task.customerName}</span>
                    <Badge variant={isDone(task.status) ? 'success' : 'brand'} className="text-[11px]">
                      {task.distanceKm} km away
                    </Badge>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-gray-100 text-gray-700">
                      {task.planName}
                    </span>
                  </div>

                  <p className="text-xs text-gray-600 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-brand-600 flex-shrink-0" />
                    <span>{formatAddressString(task.address)}</span>
                  </p>

                  <div className="flex items-center gap-4 text-xs text-gray-500 pt-0.5">
                    <span className="flex items-center gap-1 font-medium">
                      <Clock className="w-3.5 h-3.5 text-gray-400" /> {task.timeSlot}
                    </span>
                    <span>Waste: <strong className="text-gray-800">{task.wasteType}</strong></span>
                  </div>
                </div>

                {/* Status / Action Button */}
                <div className="flex sm:flex-col items-end justify-between sm:justify-center gap-2">
                  {isDone(task.status) ? (
                    <div className="text-right">
                      <Badge variant="success" className="px-3 py-1 text-xs font-bold">
                        ✓ Completed Today
                      </Badge>
                      {task.completedAt && (
                        <div className="text-[11px] text-gray-500 font-semibold mt-1">
                          at {task.completedAt} by {task.completedByCollectorName || driverName}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Button
                      size="sm"
                      className="bg-brand-600 hover:bg-brand-700 text-white font-bold px-4 cursor-pointer"
                      isLoading={isSubmitting === task.id}
                      onClick={() => handleCompleteDailyTask(task.id, task.customerName)}
                      leftIcon={<CheckCircle2 className="w-4 h-4" />}
                    >
                      Mark as Complete
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Quick Actions */}
      <Card className="p-6 space-y-4 border-l-4 border-l-brand-600 bg-white shadow-sm">
        <div className="flex items-center justify-between">
          <Badge variant="brand">QUICK ACTIONS</Badge>
          <span className="text-xs font-semibold text-gray-500">{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' })}</span>
        </div>
        <div className="flex gap-3 pt-2">
          <Link href={ROUTES.collectorMap} className="flex-1">
            <Button className="w-full" size="lg" leftIcon={<Navigation className="w-4 h-4" />}>
              Start Route Navigation
            </Button>
          </Link>
          <Link href={ROUTES.collectorJobs}>
            <Button variant="secondary" size="lg">
              View All Jobs Feed
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  )
}
