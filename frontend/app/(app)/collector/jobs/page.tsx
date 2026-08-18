'use client'
import React, { useEffect, useState } from 'react'
import { pickupService, subscriptionService } from '@/services'
import { Card, Button, Badge, Tabs } from '@/components/ui'
import { formatAddressString } from '@/lib/utils'
import type { Pickup, DailySubscriptionTask } from '@/types'
import { MapPin, CheckCircle2 } from 'lucide-react'

export default function CollectorJobsPage() {
  const [jobs, setJobs] = useState<Pickup[]>([])
  const [dailyTasks, setDailyTasks] = useState<DailySubscriptionTask[]>([])
  const [radiusKm, setRadiusKm] = useState<number>(10)
  const [activeTab, setActiveTab] = useState('DAILY_SUBSCRIPTIONS')
  const [isSubmitting, setIsSubmitting] = useState<string | null>(null)

  const loadData = async () => {
    const j = await pickupService.getAllPickups()
    const r = await subscriptionService.getOperatingRadius()
    const dt = await subscriptionService.getDailySubscriptionTasks(r)
    setJobs(j)
    setRadiusKm(r)
    setDailyTasks(dt)
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleStatusChange = async (id: string, newStatus: any) => {
    await pickupService.updatePickupStatus(id, newStatus)
    setJobs(prev => prev.map(j => j.id === id ? { ...j, status: newStatus } : j))
  }

  const handleCompleteDailyTask = async (taskId: string) => {
    setIsSubmitting(taskId)
    try {
      await subscriptionService.completeDailyTask(taskId, 'Ramesh Kumar')
      setDailyTasks(prev =>
        prev.map(t =>
          t.id === taskId
            ? { ...t, status: 'COMPLETED', completedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), completedByCollectorName: 'Ramesh Kumar' }
            : t
        )
      )
    } finally {
      setIsSubmitting(null)
    }
  }

  const pendingDailyCount = dailyTasks.filter(t => t.status === 'PENDING').length

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12 font-sans text-gray-900">
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900">Collector Jobs & Daily Tasks</h1>
        <p className="text-sm text-gray-500">
          Daily subscription plan locations within <span className="font-bold text-gray-800">{radiusKm} km</span> and assigned on-demand jobs.
        </p>
      </div>

      <Tabs
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: 'DAILY_SUBSCRIPTIONS', label: `Daily Subscriptions (≤${radiusKm}km)`, badge: pendingDailyCount },
          { id: 'ASSIGNED', label: 'On-Demand / Active', badge: jobs.filter(j => j.status === 'ASSIGNED' || j.status === 'ON_THE_WAY').length },
          { id: 'COMPLETED', label: 'Completed History', badge: jobs.filter(j => j.status === 'COMPLETED').length + dailyTasks.filter(t => t.status === 'COMPLETED').length },
        ]}
      />

      {/* TAB 1: DAILY SUBSCRIPTIONS */}
      {activeTab === 'DAILY_SUBSCRIPTIONS' && (
        <div className="space-y-4">
          <div className="p-4 bg-brand-50 border border-brand-200 rounded-xl text-xs text-brand-900 font-semibold flex items-center justify-between">
            <span>📍 Showing all household daily collection plans within <strong>{radiusKm} km</strong> radius.</span>
            <span>Radius Set by Admin: <strong>{radiusKm} km</strong></span>
          </div>

          {dailyTasks.map(task => {
            const customerName = task.customerName || 'Priya Sharma'
            const customerPhone = task.customerPhone || '+91 98765 43210'
            const planName = task.planName || 'Daily Household Plan'
            const timeSlot = task.timeSlot || '7:00 AM – 9:00 AM'
            const distance = task.distanceKm ?? 1.5
            const wasteType = task.wasteType || 'Household Wet & Dry'

            return (
              <Card key={task.id} className="p-5 space-y-3 shadow-xs border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-gray-900 text-base">{customerName}</h3>
                    <p className="text-xs text-gray-500">{planName} · Slot: {timeSlot}</p>
                  </div>
                  <Badge variant={task.status === 'COMPLETED' ? 'success' : 'brand'}>
                    {distance} km away
                  </Badge>
                </div>

                <div className="text-sm text-gray-700 flex items-start gap-2 bg-gray-50 p-3 rounded-xl">
                  <MapPin className="w-4 h-4 text-brand-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-gray-900">{customerName} ({customerPhone})</div>
                    <div className="text-xs text-gray-600 mt-0.5">{formatAddressString(task.address)}</div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                  <div className="text-xs text-gray-500">
                    Waste Type: <strong className="text-gray-800">{wasteType}</strong>
                  </div>
                  {task.status === 'COMPLETED' ? (
                    <Badge variant="success">✓ Completed Today ({task.completedAt})</Badge>
                  ) : (
                    <Button
                      size="sm"
                      className="bg-brand-600 hover:bg-brand-700 text-white font-bold"
                      isLoading={isSubmitting === task.id}
                      onClick={() => handleCompleteDailyTask(task.id)}
                      leftIcon={<CheckCircle2 className="w-4 h-4" />}
                    >
                      Mark as Complete Daily
                    </Button>
                  )}
                </div>
              </Card>
            )
          })}
        </div>
      )}

      {/* TAB 2: ASSIGNED / ON-DEMAND */}
      {activeTab === 'ASSIGNED' && (
        <div className="space-y-4">
          {jobs
            .filter(j => j.status === 'ASSIGNED' || j.status === 'ON_THE_WAY' || j.status === 'ARRIVED')
            .map(job => (
              <Card key={job.id} className="p-5 space-y-4 shadow-xs border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-gray-900 text-base">{job.wasteType || 'Mixed Waste'} Pickup</h3>
                    <p className="text-xs text-gray-500">ID: {job.id} · Slot: {job.scheduledTimeSlot || '8:00 AM – 10:00 AM'}</p>
                  </div>
                  <Badge variant="brand">{job.status}</Badge>
                </div>

                <div className="text-sm text-gray-700 flex items-start gap-2 bg-gray-50 p-3 rounded-xl">
                  <MapPin className="w-4 h-4 text-brand-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-gray-900">Priya Sharma (+91 98765 43210)</div>
                    <div className="text-xs text-gray-600 mt-0.5">{formatAddressString(job.address)}</div>
                  </div>
                </div>

                <div className="flex gap-2 pt-2 border-t border-gray-100">
                  {job.status === 'ASSIGNED' && (
                    <Button size="sm" variant="outline" className="flex-1 text-xs" onClick={() => handleStatusChange(job.id, 'ON_THE_WAY')}>
                      Start Navigation
                    </Button>
                  )}
                  {job.status === 'ON_THE_WAY' && (
                    <Button size="sm" variant="outline" className="flex-1 text-xs" onClick={() => handleStatusChange(job.id, 'ARRIVED')}>
                      Arrived at Doorstep
                    </Button>
                  )}
                  <Button size="sm" className="flex-1 bg-green-600 hover:bg-green-700 text-white text-xs font-bold" onClick={() => handleStatusChange(job.id, 'COMPLETED')}>
                    ✓ Complete Pickup (₹80)
                  </Button>
                </div>
              </Card>
            ))}
        </div>
      )}

      {/* TAB 3: COMPLETED */}
      {activeTab === 'COMPLETED' && (
        <div className="space-y-4">
          {dailyTasks.filter(t => t.status === 'COMPLETED').map(task => (
            <Card key={task.id} className="p-4 bg-green-50/50 border-green-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-900">{task.customerName || 'Priya Sharma'} — Daily Subscription</span>
                <Badge variant="success">Completed ({task.completedAt})</Badge>
              </div>
              <p className="text-xs text-gray-600">{formatAddressString(task.address)}</p>
            </Card>
          ))}
          {jobs.filter(j => j.status === 'COMPLETED').map(job => (
            <Card key={job.id} className="p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-900">{job.wasteType || 'Mixed Waste'} Pickup</span>
                <Badge variant="success">Completed</Badge>
              </div>
              <p className="text-xs text-gray-500">ID: {job.id} · Completed at {job.completedAt || 'Today'}</p>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
