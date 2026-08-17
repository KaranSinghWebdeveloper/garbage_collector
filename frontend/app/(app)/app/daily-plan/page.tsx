'use client'
import React, { useState } from 'react'
import { generateCalendarDays } from '@/mock'
import { Card, Badge, Button } from '@/components/ui'
import { CalendarCheck, CheckCircle2, PauseCircle, PlayCircle, Clock } from 'lucide-react'

export default function DailyPlanPage() {
  const [isPaused, setIsPaused] = useState(false)
  const days = generateCalendarDays()

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Daily Subscription Plan</h1>
          <p className="text-sm text-gray-500">Manage your recurring household garbage collection.</p>
        </div>

        <Button
          variant={isPaused ? 'primary' : 'outline'}
          onClick={() => setIsPaused(!isPaused)}
          leftIcon={isPaused ? <PlayCircle className="w-4 h-4" /> : <PauseCircle className="w-4 h-4" />}
        >
          {isPaused ? 'Resume Plan' : 'Pause Subscription'}
        </Button>
      </div>

      {/* Plan Details Card */}
      <Card className="p-6 bg-white space-y-4 border-l-4 border-l-brand-600">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-gray-900">Standard Daily Plan</h3>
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
            <div className="text-sm font-bold text-brand-600 mt-1">Tomorrow (Aug 17)</div>
          </div>
          <div className="bg-gray-50 p-3 rounded-xl">
            <div className="text-xs text-gray-500 font-semibold">Pickups Completed</div>
            <div className="text-sm font-bold text-gray-900 mt-1">14 / 26</div>
          </div>
          <div className="bg-gray-50 p-3 rounded-xl">
            <div className="text-xs text-gray-500 font-semibold">Renewal Date</div>
            <div className="text-sm font-bold text-gray-900 mt-1">Sep 1, 2024</div>
          </div>
        </div>
      </Card>

      {/* Monthly Interactive Calendar */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-900">August 2024 Pickup Calendar</h3>
          <div className="flex items-center gap-4 text-xs font-semibold text-gray-600">
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-green-500 inline-block" /> Completed</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-amber-400 inline-block" /> Missed</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-brand-600 inline-block" /> Today</span>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2 text-center pt-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
            <div key={d} className="text-xs font-bold text-gray-400 py-1">{d}</div>
          ))}

          {days.map((day, idx) => {
            if (day.status === 'empty') return <div key={idx} />
            const colorMap = {
              completed: 'bg-green-100 text-green-800 border-green-200',
              today: 'bg-brand-600 text-white font-bold ring-2 ring-brand-300',
              missed: 'bg-amber-100 text-amber-800 border-amber-200',
              upcoming: 'bg-gray-50 text-gray-700 border-gray-100',
              'no-service': 'bg-gray-100 text-gray-400 border-dashed',
              empty: '',
            }
            return (
              <div
                key={idx}
                className={`h-12 rounded-xl border flex flex-col items-center justify-center text-xs font-semibold ${colorMap[day.status]}`}
              >
                <span>{day.date}</span>
                {day.status === 'completed' && <span className="text-[9px]">✓</span>}
                {day.status === 'today' && <span className="text-[9px]">Today</span>}
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}
