'use client'
import React, { useState } from 'react'
import { generateCalendarDays } from '@/mock'
import { Card, Badge, Button } from '@/components/ui'
import { subscriptionService } from '@/services'
import { PauseCircle, PlayCircle } from 'lucide-react'

export default function DailyPlanPage() {
  const [isPaused, setIsPaused] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const days = generateCalendarDays()

  const handleTogglePause = async () => {
    setIsLoading(true)
    try {
      if (isPaused) {
        await subscriptionService.resumeSubscription('sub-1')
        setIsPaused(false)
      } else {
        await subscriptionService.pauseSubscription('sub-1')
        setIsPaused(true)
      }
    } catch {
      setIsPaused(!isPaused)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Daily Subscription Plan</h1>
          <p className="text-sm text-gray-500">Manage your recurring household garbage collection plan.</p>
        </div>

        <Button
          variant={isPaused ? 'primary' : 'outline'}
          onClick={handleTogglePause}
          isLoading={isLoading}
          leftIcon={isPaused ? <PlayCircle className="w-4 h-4" /> : <PauseCircle className="w-4 h-4" />}
        >
          {isPaused ? 'Resume Plan' : 'Pause Subscription'}
        </Button>
      </div>

      {/* Plan Details Card */}
      <Card className="p-6 bg-white space-y-4 border-l-4 border-l-brand-600">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-gray-900">Essential Daily Plan</h3>
            <p className="text-xs text-gray-500">₹299/month · Daily Doorstep Pickup (Wednesdays Weekly Off)</p>
          </div>
          <Badge variant={isPaused ? 'warning' : 'success'}>{isPaused ? 'PAUSED' : 'ACTIVE'}</Badge>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center pt-2">
          <div className="bg-gray-50 p-3 rounded-xl">
            <div className="text-xs text-gray-500 font-semibold">Preferred Slot</div>
            <div className="text-sm font-bold text-gray-900 mt-1">6:00 – 10:00 AM</div>
          </div>
          <div className="bg-gray-50 p-3 rounded-xl">
            <div className="text-xs text-gray-500 font-semibold">Next Pickup</div>
            <div className="text-sm font-bold text-brand-600 mt-1">Tomorrow</div>
          </div>
          <div className="bg-gray-50 p-3 rounded-xl">
            <div className="text-xs text-gray-500 font-semibold">Pickups Completed</div>
            <div className="text-sm font-bold text-gray-900 mt-1">14 / 26</div>
          </div>
          <div className="bg-gray-50 p-3 rounded-xl">
            <div className="text-xs text-gray-500 font-semibold">Renewal Date</div>
            <div className="text-sm font-bold text-gray-900 mt-1">Sep 1, 2026</div>
          </div>
        </div>
      </Card>

      {/* Monthly Interactive Calendar */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-900">Pickup Calendar</h3>
          <div className="flex items-center gap-4 text-xs font-semibold text-gray-600">
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-green-500 inline-block" /> Completed</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-amber-400 inline-block" /> Missed</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-brand-600 inline-block" /> Today</span>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2 text-center pt-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
            <div key={d} className="text-xs font-bold text-gray-400 uppercase py-2">
              {d}
            </div>
          ))}
          {days.map((day, i) => (
            <div
              key={i}
              className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center justify-center min-h-[54px] ${
                day.status === 'today'
                  ? 'border-brand-600 bg-brand-50 text-brand-700 ring-2 ring-brand-500/20'
                  : day.status === 'completed'
                  ? 'border-green-200 bg-green-50 text-green-700'
                  : day.status === 'missed'
                  ? 'border-amber-200 bg-amber-50 text-amber-700'
                  : 'border-gray-100 bg-gray-50/50 text-gray-700'
              }`}
            >
              <span>{day.date || ''}</span>
              <span className="text-[9px] opacity-75 font-semibold uppercase">{day.status}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
