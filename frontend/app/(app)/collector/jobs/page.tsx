'use client'
import React, { useEffect, useState } from 'react'
import { pickupService, subscriptionService } from '@/services'
import { Card, Button, Badge, Tabs, Input } from '@/components/ui'
import { formatAddressString } from '@/lib/utils'
import type { Pickup, DailySubscriptionTask } from '@/types'
import { MapPin, CheckCircle2, RefreshCw, KeyRound, X, AlertCircle, ShieldCheck } from 'lucide-react'

export default function CollectorJobsPage() {
  const [jobs, setJobs] = useState<Pickup[]>([])
  const [dailyTasks, setDailyTasks] = useState<DailySubscriptionTask[]>([])
  const [radiusKm, setRadiusKm] = useState<number>(10)
  const [activeTab, setActiveTab] = useState('DAILY_SUBSCRIPTIONS')
  const [isSubmitting, setIsSubmitting] = useState<string | null>(null)
  const [isLoadingData, setIsLoadingData] = useState<boolean>(true)

  // OTP Verification Modal State
  const [otpJobId, setOtpJobId] = useState<string | null>(null)
  const [otpCode, setOtpCode] = useState<string>('')
  const [otpError, setOtpError] = useState<string>('')

  const loadData = async () => {
    setIsLoadingData(true)
    try {
      const j = await pickupService.getAllPickups()
      const r = await subscriptionService.getOperatingRadius()
      const dt = await subscriptionService.getDailySubscriptionTasks(r)
      setJobs(j)
      setRadiusKm(r)
      setDailyTasks(dt)
    } finally {
      setIsLoadingData(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleAcceptJob = async (jobId: string) => {
    setIsSubmitting(jobId)
    try {
      await pickupService.acceptJob(jobId)
      await loadData()
    } catch (err: any) {
      alert(err.message || 'Failed to accept job.')
    } finally {
      setIsSubmitting(null)
    }
  }

  const handleCancelAcceptance = async (jobId: string) => {
    if (!confirm('Are you sure you want to release this job? Another collector will be able to accept it.')) return
    setIsSubmitting(jobId)
    try {
      await pickupService.cancelAcceptanceJob(jobId)
      await loadData()
    } catch (err: any) {
      alert(err.message || 'Failed to cancel acceptance.')
    } finally {
      setIsSubmitting(null)
    }
  }

  const handleStatusChange = async (id: string, newStatus: any) => {
    setIsSubmitting(id)
    try {
      await pickupService.updatePickupStatus(id, newStatus)
      setJobs(prev => prev.map(j => j.id === id ? { ...j, status: newStatus, completedAt: new Date().toLocaleTimeString() } : j))
    } finally {
      setIsSubmitting(null)
    }
  }

  const handleVerifyOtpAndComplete = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!otpJobId || !otpCode) return
    setIsSubmitting(otpJobId)
    setOtpError('')
    try {
      await pickupService.completePickupWithOtp(otpJobId, otpCode)
      setOtpJobId(null)
      setOtpCode('')
      await loadData()
    } catch (err: any) {
      setOtpError(err?.response?.data?.message || err?.message || 'Invalid OTP code. Please ask the customer for the correct 6-digit OTP.')
    } finally {
      setIsSubmitting(null)
    }
  }

  const handleCompleteDailyTask = async (taskId: string) => {
    setIsSubmitting(taskId)
    try {
      await subscriptionService.completeDailyTask(taskId, 'Ramesh Kumar')
      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      setDailyTasks(prev =>
        prev.map(t =>
          t.id === taskId
            ? { ...t, status: 'COMPLETED', completedAt: timeStr, completedByCollectorName: 'Ramesh Kumar' }
            : t
        )
      )
    } finally {
      setIsSubmitting(null)
    }
  }

  const pendingDailyTasks = dailyTasks.filter(t => t.status !== 'COMPLETED')
  const completedDailyTasks = dailyTasks.filter(t => t.status === 'COMPLETED')
  const activePickups = jobs.filter(j => ['REQUESTED', 'ASSIGNED', 'ACCEPTED', 'ON_THE_WAY', 'ARRIVED'].includes(j.status) && (j as any).pickup_type !== 'DAILY_SUBSCRIPTION' && (j as any).pickupType !== 'DAILY_SUBSCRIPTION')
  const completedPickups = jobs.filter(j => ['COMPLETED', 'COLLECTED'].includes(j.status) && (j as any).pickup_type !== 'DAILY_SUBSCRIPTION' && (j as any).pickupType !== 'DAILY_SUBSCRIPTION')

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12 font-sans text-gray-900">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Collector Jobs & Daily Tasks</h1>
          <p className="text-sm text-gray-500">
            Daily subscription plan locations within <span className="font-bold text-gray-800">{radiusKm} km</span> and assigned on-demand jobs.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={loadData} isLoading={isLoadingData} leftIcon={<RefreshCw className="w-4 h-4" />}>
          Refresh Tasks
        </Button>
      </div>

      <Tabs
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: 'DAILY_SUBSCRIPTIONS', label: `Daily Subscriptions (≤${radiusKm}km)`, badge: pendingDailyTasks.length },
          { id: 'ASSIGNED', label: 'On-Demand / Active', badge: activePickups.length },
          { id: 'COMPLETED', label: 'Completed History', badge: completedDailyTasks.length + completedPickups.length },
        ]}
      />

      {/* TAB 1: DAILY SUBSCRIPTIONS */}
      {activeTab === 'DAILY_SUBSCRIPTIONS' && (
        <div className="space-y-4">
          <div className="p-4 bg-brand-50 border border-brand-200 rounded-xl text-xs text-brand-900 font-semibold flex items-center justify-between">
            <span>📍 Showing all household daily collection plans within <strong>{radiusKm} km</strong> radius.</span>
            <span>Radius Set by Admin: <strong>{radiusKm} km</strong></span>
          </div>

          {pendingDailyTasks.length === 0 ? (
            <Card className="p-8 text-center space-y-3 bg-green-50/40 border-green-200">
              <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto text-xl font-bold">
                ✓
              </div>
              <h3 className="text-base font-extrabold text-gray-900">All Daily Pickups Completed!</h3>
              <p className="text-xs text-gray-500">You have marked all active daily subscription pickups complete for today.</p>
              <Button size="sm" variant="outline" onClick={() => setActiveTab('COMPLETED')}>
                View Completed History ({completedDailyTasks.length})
              </Button>
            </Card>
          ) : (
            pendingDailyTasks.map(task => {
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
                    <Badge variant="brand">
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
                    <Button
                      size="sm"
                      className="bg-brand-600 hover:bg-brand-700 text-white font-bold cursor-pointer"
                      isLoading={isSubmitting === task.id}
                      onClick={() => handleCompleteDailyTask(task.id)}
                      leftIcon={<CheckCircle2 className="w-4 h-4" />}
                    >
                      ✓ Mark as Complete Daily
                    </Button>
                  </div>
                </Card>
              )
            })
          )}
        </div>
      )}

      {/* TAB 2: ASSIGNED / ON-DEMAND */}
      {activeTab === 'ASSIGNED' && (
        <div className="space-y-4">
          {activePickups.length === 0 ? (
            <Card className="p-8 text-center space-y-2 bg-gray-50 border-gray-200">
              <h3 className="text-sm font-bold text-gray-700">No Active On-Demand Pickups Available</h3>
              <p className="text-xs text-gray-500">New doorstep pickup requests from customers in your operating radius will appear here.</p>
            </Card>
          ) : (
            activePickups.map(job => {
              const isAccepted = job.status !== 'REQUESTED'
              const custName = (job as any).customerName || (job as any).customer_name || 'Priya Sharma 2'
              const custPhone = (job as any).customerPhone || (job as any).customer_phone || '+91 98765 43210'

              return (
                <Card key={job.id} className={`p-5 space-y-4 shadow-xs border transition-colors ${isAccepted ? 'border-brand-300 bg-white' : 'border-amber-200 bg-amber-50/20'}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-gray-900 text-base">{job.wasteType || (job as any).waste_type || 'Mixed Waste'} Pickup</h3>
                        {!isAccepted && (
                          <Badge variant="warning" className="text-[10px] uppercase">
                            Available to Accept
                          </Badge>
                        )}
                        {isAccepted && (
                          <Badge variant="success" className="text-[10px] uppercase">
                            Claimed / Accepted
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">ID: {job.id} · Slot: {job.scheduledTimeSlot || '8:00 AM – 10:00 AM'}</p>
                    </div>
                    <Badge variant={isAccepted ? 'brand' : 'neutral'}>{job.status}</Badge>
                  </div>

                  <div className="text-sm text-gray-700 flex items-start gap-2 bg-gray-50 p-3 rounded-xl">
                    <MapPin className="w-4 h-4 text-brand-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-gray-900">{custName} ({custPhone})</div>
                      <div className="text-xs text-gray-600 mt-0.5">{formatAddressString(job.address)}</div>
                    </div>
                  </div>

                  {/* ACTION BAR */}
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100">
                    {!isAccepted ? (
                      /* UNACCEPTED JOB: SHOW ACCEPT BUTTON */
                      <Button
                        size="sm"
                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold py-2.5 shadow-md cursor-pointer flex items-center justify-center gap-2"
                        isLoading={isSubmitting === job.id}
                        onClick={() => handleAcceptJob(job.id)}
                        leftIcon={<ShieldCheck className="w-4 h-4" />}
                      >
                        ✓ Accept Pickup Job
                      </Button>
                    ) : (
                      /* ACCEPTED JOB: SHOW WORKFLOW + OTP VERIFICATION */
                      <>
                        {job.status === 'ASSIGNED' && (
                          <Button size="sm" variant="outline" className="flex-1 text-xs font-bold" onClick={() => handleStatusChange(job.id, 'ON_THE_WAY')}>
                            Start Navigation
                          </Button>
                        )}
                        {job.status === 'ON_THE_WAY' && (
                          <Button size="sm" variant="outline" className="flex-1 text-xs font-bold" onClick={() => handleStatusChange(job.id, 'ARRIVED')}>
                            Arrived at Doorstep
                          </Button>
                        )}
                        <Button
                          size="sm"
                          className="flex-1 bg-brand-600 hover:bg-brand-700 text-white text-xs font-extrabold cursor-pointer flex items-center justify-center gap-1.5"
                          onClick={() => {
                            setOtpJobId(job.id)
                            setOtpCode('')
                            setOtpError('')
                          }}
                          leftIcon={<KeyRound className="w-4 h-4 text-brand-200" />}
                        >
                          🔑 Enter OTP & Complete
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-red-600 hover:bg-red-50 text-xs font-bold"
                          isLoading={isSubmitting === job.id}
                          onClick={() => handleCancelAcceptance(job.id)}
                        >
                          Release Job
                        </Button>
                      </>
                    )}
                  </div>
                </Card>
              )
            })
          )}
        </div>
      )}

      {/* TAB 3: COMPLETED */}
      {activeTab === 'COMPLETED' && (
        <div className="space-y-4">
          {completedDailyTasks.length === 0 && completedPickups.length === 0 ? (
            <Card className="p-8 text-center space-y-2 bg-gray-50 border-gray-200">
              <h3 className="text-sm font-bold text-gray-700">No Completed Pickup History Yet</h3>
              <p className="text-xs text-gray-500">Pickups you mark complete will be logged here with timestamps and address details.</p>
            </Card>
          ) : (
            <>
              {completedDailyTasks.map(task => (
                <Card key={task.id} className="p-4 bg-green-50/50 border-green-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-gray-900">{task.customerName || 'Priya Sharma'} — {task.wasteType || 'Daily Household Waste'}</span>
                    <Badge variant="success">Completed ({task.completedAt || 'Today'})</Badge>
                  </div>
                  <p className="text-xs text-gray-600">{formatAddressString(task.address)}</p>
                </Card>
              ))}
              {completedPickups.map(job => (
                <Card key={job.id} className="p-4 space-y-2 bg-green-50/30 border-green-200">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-gray-900">{job.wasteType || (job as any).waste_type || 'Mixed Waste'} Pickup</span>
                    <Badge variant="success">Completed OTP Verified ({job.completedAt || 'Today'})</Badge>
                  </div>
                  <p className="text-xs text-gray-500">ID: {job.id} · Verified Doorstep Collection</p>
                </Card>
              ))}
            </>
          )}
        </div>
      )}

      {/* ── OTP VERIFICATION MODAL ── */}
      {otpJobId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white border border-gray-200 rounded-3xl max-w-md w-full p-6 text-gray-900 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-brand-100 text-brand-700 flex items-center justify-center font-bold">
                  <KeyRound className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-gray-900">Verify Customer OTP</h3>
                  <p className="text-xs text-gray-500">Ask the customer for their 6-digit doorstep OTP code.</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setOtpJobId(null)
                  setOtpError('')
                }}
                className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {otpError && (
              <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                <span>{otpError}</span>
              </div>
            )}

            <form onSubmit={handleVerifyOtpAndComplete} className="space-y-4">
              <div>
                <label className="block text-xs font-extrabold text-gray-700 uppercase tracking-wider mb-2">
                  Enter 6-Digit Customer OTP:
                </label>
                <Input
                  type="text"
                  maxLength={6}
                  required
                  placeholder="e.g. 482951"
                  value={otpCode}
                  onChange={e => setOtpCode(e.target.value.replace(/\D/g, ''))}
                  className="text-center text-2xl font-black tracking-widest font-mono text-brand-700 py-3 rounded-2xl border-2 border-brand-300 focus:border-brand-600 focus:ring-brand-500"
                  autoFocus
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setOtpJobId(null)
                    setOtpError('')
                  }}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  isLoading={isSubmitting === otpJobId}
                  leftIcon={<CheckCircle2 className="w-4 h-4" />}
                >
                  Verify & Complete Pickup
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

