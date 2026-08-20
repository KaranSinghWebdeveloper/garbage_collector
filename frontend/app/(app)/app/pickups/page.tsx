'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { pickupService } from '@/services'
import { ROUTES } from '@/config/constants'
import { Card, Badge, Button, Tabs } from '@/components/ui'
import { getPickupStatusColor, getPickupStatusLabel, formatCurrency } from '@/lib/utils'
import type { Pickup } from '@/types'
import { MapPin, Truck } from 'lucide-react'

export default function PickupHistoryPage() {
  const [pickups, setPickups] = useState<Pickup[]>([])
  const [activeTab, setActiveTab] = useState('ALL')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    pickupService.getPickups().then(res => {
      setPickups(res.data || [])
      setIsLoading(false)
    })
  }, [])

  const filtered = pickups.filter(p => {
    if (activeTab === 'ALL') return true
    if (activeTab === 'ACTIVE') {
      return ['REQUESTED', 'ASSIGNED', 'ACCEPTED', 'ON_THE_WAY', 'ARRIVED', 'PENDING'].includes(p.status)
    }
    if (activeTab === 'COMPLETED') {
      return ['COMPLETED', 'COLLECTED'].includes(p.status)
    }
    if (activeTab === 'MISSED') {
      return p.status === 'MISSED' || p.status === 'CANCELLED'
    }
    return p.status === activeTab
  })

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900">Pickup History</h1>
        <p className="text-sm text-gray-500">Track all past, scheduled, and completed doorstep waste pickups.</p>
      </div>

      <Tabs
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: 'ALL', label: 'All Pickups', badge: pickups.length },
          { id: 'ACTIVE', label: 'Active', badge: pickups.filter(p => ['REQUESTED', 'ASSIGNED', 'ACCEPTED', 'ON_THE_WAY', 'ARRIVED', 'PENDING'].includes(p.status)).length },
          { id: 'COMPLETED', label: 'Completed', badge: pickups.filter(p => ['COMPLETED', 'COLLECTED'].includes(p.status)).length },
          { id: 'MISSED', label: 'Missed / Cancelled', badge: pickups.filter(p => p.status === 'MISSED' || p.status === 'CANCELLED').length },
        ]}
      />

      {isLoading ? (
        <div className="p-8 text-center text-gray-500">Loading pickups history...</div>
      ) : filtered.length === 0 ? (
        <Card className="p-8 text-center text-gray-500 space-y-3">
          <div className="text-3xl">📦</div>
          <div className="text-sm font-bold text-gray-800">No pickups found in this category.</div>
          <Link href={ROUTES.requestPickup}>
            <Button size="sm">Book a New Pickup</Button>
          </Link>
        </Card>
      ) : (
        <div className="space-y-4">
          {filtered.map(pickup => {
            const pickupTitle = (pickup as any).wasteType || (pickup as any).notes || (pickup as any).waste_type || 'Mixed Waste'

            return (
              <Card key={pickup.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-900 text-base">{pickupTitle}</span>
                    <Badge className={getPickupStatusColor(pickup.status)}>{getPickupStatusLabel(pickup.status)}</Badge>
                  </div>
                <div className="text-xs text-gray-500 flex items-center gap-3">
                  <span>📅 {pickup.scheduledDate || 'Today'}</span>
                  <span>⏰ {pickup.scheduledTimeSlot || '07:00 AM - 09:00 AM'}</span>
                  <span>ID: {pickup.id}</span>
                </div>
                <div className="text-xs text-gray-600 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-gray-400" /> {pickup.address?.line1 || 'Flat 402, Green Valley Apartments'}, {pickup.address?.city || 'Mumbai'}
                </div>

                {/* Display OTP ONLY for Active/Scheduled Pickup requests */}
                {['REQUESTED', 'ASSIGNED', 'ACCEPTED', 'ON_THE_WAY', 'ARRIVED', 'PENDING'].includes(pickup.status) &&
                 ((pickup as any).pickup_otp || (pickup as any).pickupOtp) ? (
                  <div className="mt-2 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-brand-50 border border-brand-200 text-brand-900 font-extrabold text-xs">
                    <span className="text-[11px] text-brand-700 font-semibold uppercase tracking-wider">Verification OTP:</span>
                    <span className="text-sm font-black tracking-widest text-brand-700 font-mono bg-white px-2 py-0.5 rounded-md border border-brand-300 shadow-xs">
                      {(pickup as any).pickup_otp || (pickup as any).pickupOtp}
                    </span>
                    <span className="text-[10px] text-brand-600 font-medium">(Share with collector)</span>
                  </div>
                ) : null}
              </div>

              <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2 border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-100">
                <div className="text-right">
                  <div className="text-sm font-extrabold text-gray-900">
                    {formatCurrency(pickup.totalAmount || pickup.serviceFee || (pickup as any).estimated_amount || (pickup as any).estimatedAmount || 49)}
                  </div>
                  <div className="text-[10px] text-gray-500 font-medium uppercase">{pickup.quantity || 'Medium'}</div>
                </div>

                {['ASSIGNED', 'ACCEPTED', 'ON_THE_WAY', 'ARRIVED'].includes(pickup.status) && (
                  <Link href={ROUTES.tracking}>
                    <Button size="sm" variant="primary" leftIcon={<Truck className="w-3.5 h-3.5" />}>
                      Track Driver
                    </Button>
                  </Link>
                )}
              </div>
            </Card>
          )})}
        </div>
      )}
    </div>
  )
}
