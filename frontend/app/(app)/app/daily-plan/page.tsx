'use client'
import React, { useEffect, useState, useCallback } from 'react'
import { subscriptionService } from '@/services'
import { Card, Badge, Button } from '@/components/ui'
import {
  PauseCircle, PlayCircle, RefreshCw, CalendarDays,
  Clock, CheckCircle2, RotateCcw, AlertCircle, Zap,
} from 'lucide-react'

// ── Types ────────────────────────────────────────────────────────────
interface CalendarDay { date: number; status: string }
interface SubData {
  id: string; status: string; planName: string; price: number
  currency: string; frequency: string; maxPickupsPerPeriod: number
  description: string; startDate: string; renewalDate: string | null
  autoRenew: boolean; preferredTimeSlot: string; weeklyOffDay: string
}

// ── Calendar cell ────────────────────────────────────────────────────
function DayCell({ day }: { day: CalendarDay }) {
  if (day.date === 0) return <div className="min-h-[44px] sm:min-h-[54px]" />
  const cfg: Record<string, { bg: string; text: string; label: string }> = {
    completed:    { bg: 'bg-emerald-50 border-emerald-200', text: 'text-emerald-700', label: '✓' },
    missed:       { bg: 'bg-amber-50 border-amber-200',     text: 'text-amber-700',   label: '!' },
    today:        { bg: 'bg-brand-50 border-brand-500 ring-2 ring-brand-400/30', text: 'text-brand-700', label: '•' },
    upcoming:     { bg: 'bg-gray-50 border-gray-200',       text: 'text-gray-400',    label: '' },
    'no-service': { bg: 'bg-slate-100 border-slate-200',    text: 'text-slate-400',   label: '—' },
  }
  const c = cfg[day.status] || cfg.upcoming
  return (
    <div className={`flex flex-col items-center justify-center min-h-[44px] sm:min-h-[54px] rounded-xl border text-xs font-bold transition-all ${c.bg} ${c.text}`}>
      <span className="text-sm font-extrabold leading-none">{day.date}</span>
      <span className="text-[9px] font-semibold uppercase opacity-70 mt-0.5 hidden sm:block">
        {day.status === 'no-service' ? 'off' : day.status === 'empty' ? '' : day.status}
      </span>
      <span className="text-[10px] sm:hidden opacity-80">{c.label}</span>
    </div>
  )
}

// ── Main Page ────────────────────────────────────────────────────────
export default function DailyPlanPage() {
  const [sub, setSub] = useState<SubData | null>(null)
  const [stats, setStats] = useState({ completedPickups: 0, totalPickups: 26 })
  const [calendarDays, setCalendarDays] = useState<CalendarDay[]>([])
  const [nextPickupDate, setNextPickupDate] = useState<string | null>(null)
  const [currentMonth, setCurrentMonth] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isToggling, setIsToggling] = useState(false)
  const [isSubscribing, setIsSubscribing] = useState(false)

  const load = useCallback(async () => {
    setIsLoading(true)
    try {
      const data = await subscriptionService.getActiveDailyPlan()
      setSub(data.subscription)
      setStats(data.stats)
      setCalendarDays(data.calendarDays)
      setNextPickupDate(data.nextPickupDate)
      setCurrentMonth(data.currentMonth)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  const handleSubscribe = async () => {
    setIsSubscribing(true)
    try {
      await subscriptionService.createSubscription({ planId: '', addressId: '', preferredTimeSlot: '07:00 AM - 09:00 AM', startDate: new Date().toISOString() })
      await load()
    } catch (err: any) {
      alert(err?.message || 'Failed to subscribe to daily plan.')
    } finally {
      setIsSubscribing(false)
    }
  }

  const handleTogglePause = async () => {
    if (!sub) return
    setIsToggling(true)
    try {
      if (sub.status === 'PAUSED') {
        await subscriptionService.resumeSubscription(sub.id)
        setSub({ ...sub, status: 'ACTIVE' })
      } else {
        await subscriptionService.pauseSubscription(sub.id)
        setSub({ ...sub, status: 'PAUSED' })
      }
      setTimeout(() => load(), 400)
    } catch {
      setTimeout(() => load(), 400)
    } finally {
      setIsToggling(false)
    }
  }

  const nextPickupLabel = (() => {
    if (!nextPickupDate) return 'No upcoming'
    const d = new Date(nextPickupDate)
    const todayMs = new Date().setHours(0, 0, 0, 0)
    const diff = Math.round((d.getTime() - todayMs) / 86400000)
    if (diff === 0) return 'Today'
    if (diff === 1) return 'Tomorrow'
    return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })
  })()

  const renewalLabel = sub?.renewalDate
    ? new Date(sub.renewalDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    : '—'

  const statusVariant = sub?.status === 'ACTIVE' ? 'success' : sub?.status === 'PAUSED' ? 'warning' : 'neutral'

  return (
    <div className="space-y-5 max-w-4xl mx-auto pb-8 px-1 sm:px-0">

      {/* ── Header ─────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900">Daily Subscription Plan</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">Manage your recurring household garbage collection plan.</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button variant="outline" size="sm" onClick={load} isLoading={isLoading}
            leftIcon={<RefreshCw className="w-3.5 h-3.5" />} className="text-xs">
            Refresh
          </Button>
          {sub && (
            <Button
              variant={sub.status === 'PAUSED' ? 'primary' : 'outline'} size="sm"
              onClick={handleTogglePause} isLoading={isToggling}
              leftIcon={sub.status === 'PAUSED' ? <PlayCircle className="w-4 h-4" /> : <PauseCircle className="w-4 h-4" />}
              className="text-xs">
              {sub.status === 'PAUSED' ? 'Resume Plan' : 'Pause'}
            </Button>
          )}
        </div>
      </div>

      {/* ── Loading skeleton ──────────────────────────────────── */}
      {isLoading && (
        <div className="space-y-4 animate-pulse">
          <div className="h-36 bg-gray-100 rounded-2xl" />
          <div className="h-72 bg-gray-100 rounded-2xl" />
        </div>
      )}

      {/* ── No subscription state ─────────────────────────────── */}
      {!isLoading && !sub && (
        <Card className="p-8 flex flex-col items-center justify-center text-center gap-4 bg-white border border-gray-100 shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-2xl">
            📅
          </div>
          <div className="space-y-1 max-w-md">
            <h3 className="text-lg font-bold text-gray-900">No Active Daily Subscription</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Subscribe to the Standard Household Daily Waste Collection plan (₹299/month) for hassle-free doorstep garbage pickup Monday through Saturday.
            </p>
          </div>
          <Button variant="primary" size="md" onClick={handleSubscribe} isLoading={isSubscribing} className="mt-2 font-bold px-6">
            Subscribe Now · ₹299/month
          </Button>
        </Card>
      )}

      {/* ── Plan Details Card ─────────────────────────────────── */}
      {!isLoading && sub && (
        <Card className="p-0 overflow-hidden bg-white border border-gray-100 shadow-sm">
          <div className="flex items-start justify-between px-4 sm:px-6 pt-5 pb-3 border-l-4 border-l-brand-500">
            <div className="min-w-0">
              <h3 className="text-base sm:text-lg font-extrabold text-gray-900 truncate">{sub.planName}</h3>
              <p className="text-xs text-gray-500 mt-0.5">
                ₹{sub.price}/month · {sub.frequency} Doorstep Pickup
                {sub.weeklyOffDay ? ` (${sub.weeklyOffDay}s Weekly Off)` : ''}
              </p>
            </div>
            <Badge variant={statusVariant} className="ml-3 shrink-0 text-xs uppercase font-bold">{sub.status}</Badge>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-gray-100 border-t border-gray-100">
            {[
              { label: 'Preferred Slot',     value: sub.preferredTimeSlot || '07:00 AM - 09:00 AM', icon: <Clock className="w-3.5 h-3.5 text-brand-400" />,     color: 'text-gray-900' },
              { label: 'Next Pickup',         value: nextPickupLabel,                                 icon: <CalendarDays className="w-3.5 h-3.5 text-emerald-500" />, color: 'text-brand-600' },
              { label: 'Pickups Completed',   value: `${stats.completedPickups} / ${stats.totalPickups}`, icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />, color: 'text-gray-900' },
              { label: 'Renewal Date',        value: renewalLabel,                                    icon: <RotateCcw className="w-3.5 h-3.5 text-slate-400" />,   color: 'text-gray-900' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white px-3 sm:px-4 py-4 flex flex-col items-center gap-1 text-center">
                <div className="flex items-center gap-1 text-[10px] font-semibold text-gray-400 uppercase tracking-wide">
                  {stat.icon}<span>{stat.label}</span>
                </div>
                <div className={`text-xs sm:text-sm font-extrabold ${stat.color} mt-0.5 leading-tight`}>{stat.value}</div>
              </div>
            ))}
          </div>

          {sub.autoRenew && (
            <div className="flex items-center gap-2 px-4 sm:px-6 py-2.5 bg-emerald-50 border-t border-emerald-100 text-xs text-emerald-700 font-semibold">
              <Zap className="w-3.5 h-3.5 shrink-0" />
              Auto-renew enabled · Renews on {renewalLabel}
            </div>
          )}
        </Card>
      )}

      {/* ── Pickup Calendar ───────────────────────────────────── */}
      {!isLoading && sub && (
        <Card className="p-4 sm:p-6 bg-white border border-gray-100 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-base font-extrabold text-gray-900">Pickup Calendar</h3>
              {currentMonth && <p className="text-xs text-gray-400 mt-0.5">{currentMonth}</p>}
            </div>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[10px] sm:text-xs font-semibold text-gray-500">
              {[
                { color: 'bg-emerald-400', label: 'Completed' },
                { color: 'bg-amber-400',   label: 'Missed' },
                { color: 'bg-brand-500',   label: 'Today' },
                { color: 'bg-slate-200',   label: 'Off Day' },
              ].map(l => (
                <span key={l.label} className="flex items-center gap-1">
                  <span className={`w-2.5 h-2.5 rounded-sm ${l.color} inline-block shrink-0`} />
                  {l.label}
                </span>
              ))}
            </div>
          </div>

          {/* Day-of-week headers */}
          <div className="grid grid-cols-7 gap-1 sm:gap-2 mb-1">
            {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((d, i) => (
              <div key={i} className="text-center text-[9px] sm:text-[11px] font-bold text-gray-400 uppercase py-1">
                <span className="hidden sm:inline">{d}</span>
                <span className="sm:hidden">{d[0]}</span>
              </div>
            ))}
          </div>

          {/* Calendar grid */}
          {calendarDays.length > 0 ? (
            <div className="grid grid-cols-7 gap-1 sm:gap-2">
              {calendarDays.map((day, i) => <DayCell key={i} day={day} />)}
            </div>
          ) : (
            <p className="text-center py-8 text-sm text-gray-400">No pickup calendar data for this month.</p>
          )}
        </Card>
      )}

      {/* ── Plan description ──────────────────────────────────── */}
      {!isLoading && sub?.description && (
        <Card className="p-4 sm:p-5 bg-white border border-gray-100 shadow-sm">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">About This Plan</h4>
          <p className="text-sm text-gray-600 leading-relaxed">{sub.description}</p>
        </Card>
      )}
    </div>
  )
}


