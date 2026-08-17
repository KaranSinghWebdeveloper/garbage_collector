'use client'
import React, { useEffect, useState } from 'react'
import { subscriptionService } from '@/services'
import { Card, Badge, Button } from '@/components/ui'
import type { Subscription, DailySubscriptionTask } from '@/types'
import { MapPin, Sliders, CheckCircle2, Calendar, ShieldCheck } from 'lucide-react'

const DAYS_OF_WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

export default function AdminSubscriptionsPage() {
  const [subs, setSubs] = useState<Subscription[]>([])
  const [dailyTasks, setDailyTasks] = useState<DailySubscriptionTask[]>([])
  const [radiusKm, setRadiusKm] = useState<number>(10)
  const [weeklyOffDay, setWeeklyOffDay] = useState<string>('Wednesday')

  useEffect(() => {
    subscriptionService.getAllForAdmin().then(setSubs)
    subscriptionService.getOperatingRadius().then(r => {
      setRadiusKm(r)
      subscriptionService.getAllDailySubscriptionTasks().then(setDailyTasks)
    })
    subscriptionService.getWeeklyOffDay().then(setWeeklyOffDay)
  }, [])

  const handleUpdateRadius = async (r: number) => {
    await subscriptionService.setOperatingRadius(r)
    setRadiusKm(r)
  }

  const handleUpdateOffDay = async (day: string) => {
    await subscriptionService.setWeeklyOffDay(day)
    setWeeklyOffDay(day)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Daily Subscription Directory & Dispatch</h1>
          <p className="text-sm text-slate-400">Manage active daily collection recurring plans, weekly off-days, and geofenced collector dispatch.</p>
        </div>

        <div className="flex items-center gap-2 bg-slate-800 p-2 rounded-xl border border-slate-700">
          <span className="text-xs text-slate-400 font-bold px-2">Collector Radius:</span>
          {[5, 10, 15, 20].map(r => (
            <button
              key={r}
              onClick={() => handleUpdateRadius(r)}
              className={`px-3 py-1 text-xs font-bold rounded-lg ${
                radiusKm === r ? 'bg-brand-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {r} km
            </button>
          ))}
        </div>
      </div>

      {/* WEEKLY OFF-DAY MANAGEMENT CONTROL PANEL */}
      <Card className="bg-gradient-to-r from-slate-900 to-slate-800 border-slate-700 p-6 space-y-4 text-white">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-700/80 pb-3">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-brand-400" />
            <h2 className="text-base font-bold text-white">Weekly Off-Day Manager for Daily Household Plans</h2>
          </div>
          <Badge variant="brand" className="text-xs px-3 py-1 font-bold">
            Current Weekly Off: {weeklyOffDay}
          </Badge>
        </div>

        <p className="text-xs text-slate-300">
          Households subscribing to Daily Garbage Pickup receive daily service 6 days a week. Select which day of the week is set as the official <span className="font-bold text-brand-400">Weekly Off-Day</span> for all collectors and customers:
        </p>

        <div className="flex flex-wrap gap-2 pt-1">
          {DAYS_OF_WEEK.map(day => {
            const isSelected = weeklyOffDay === day
            return (
              <button
                key={day}
                onClick={() => handleUpdateOffDay(day)}
                className={`px-4 py-2 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-brand-600 text-white border-brand-500 shadow-md ring-2 ring-brand-400/30 font-extrabold'
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                }`}
              >
                {day} {isSelected ? ' (Weekly Off)' : ''}
              </button>
            )
          })}
        </div>

        <div className="p-3 bg-slate-950/60 border border-slate-700 rounded-xl text-xs text-slate-300 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-brand-400 flex-shrink-0" />
          <span>
            Setting <span className="font-bold text-white">{weeklyOffDay}</span> as the Weekly Off-Day automatically pauses daily subscription pickup tasks on {weeklyOffDay}s across all collector & customer dashboards.
          </span>
        </div>
      </Card>

      {/* GEOFENCED DAILY SUBSCRIPTION TASKS FOR TODAY */}
      <Card className="bg-slate-800 border-slate-700 p-6 space-y-4 text-white">
        <div className="flex items-center justify-between border-b border-slate-700 pb-3">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <MapPin className="w-5 h-5 text-brand-400" />
            Today's Geofenced Household Pickups (&le; {radiusKm} km Filter Active)
          </h2>
          <Badge variant="brand">{dailyTasks.filter(t => t.distanceKm <= radiusKm).length} Households in Radius</Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {dailyTasks.map(task => {
            const isInRadius = task.distanceKm <= radiusKm
            return (
              <div
                key={task.id}
                className={`p-4 rounded-xl border flex justify-between items-start ${
                  isInRadius
                    ? task.status === 'COMPLETED'
                      ? 'bg-emerald-950/40 border-emerald-700/60 text-white'
                      : 'bg-slate-900 border-slate-700 text-white'
                    : 'bg-slate-900/40 border-slate-800 opacity-50'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm">{task.customerName}</span>
                    <Badge variant={isInRadius ? 'brand' : 'secondary'} className="text-[10px]">
                      {task.distanceKm} km
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-400">{task.address}</p>
                  <p className="text-[11px] text-slate-400">{task.planName} · {task.timeSlot}</p>
                </div>

                <div>
                  {isInRadius ? (
                    task.status === 'COMPLETED' ? (
                      <Badge variant="success">✓ Completed ({task.completedAt})</Badge>
                    ) : (
                      <Badge variant="warning">Pending Collector</Badge>
                    )
                  ) : (
                    <Badge variant="secondary">Outside {radiusKm}km</Badge>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}
