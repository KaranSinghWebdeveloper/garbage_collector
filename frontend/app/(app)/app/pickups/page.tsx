'use client'
import React, { useEffect, useState } from 'react'
import { pickupService } from '@/services'
import { Card, Badge, Button, Tabs } from '@/components/ui'
import { getPickupStatusColor, getPickupStatusLabel, formatDateTime, formatCurrency } from '@/lib/utils'
import type { Pickup } from '@/types'
import { Clock, Filter, MapPin } from 'lucide-react'

export default function PickupHistoryPage() {
  const [pickups, setPickups] = useState<Pickup[]>([])
  const [activeTab, setActiveTab] = useState('ALL')

  useEffect(() => {
    pickupService.getPickups('cust-1').then(res => setPickups(res.data))
  }, [])

  const filtered = pickups.filter(p => {
    if (activeTab === 'ALL') return true
    return p.status === activeTab
  })

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900">Pickup History</h1>
        <p className="text-sm text-gray-500">Track all past, scheduled, and completed waste pickups.</p>
      </div>

      <Tabs
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: 'ALL', label: 'All Pickups', badge: pickups.length },
          { id: 'ON_THE_WAY', label: 'Active', badge: pickups.filter(p => p.status === 'ON_THE_WAY').length },
          { id: 'COMPLETED', label: 'Completed', badge: pickups.filter(p => p.status === 'COMPLETED').length },
          { id: 'MISSED', label: 'Missed', badge: pickups.filter(p => p.status === 'MISSED').length },
        ]}
      />

      <div className="space-y-4">
        {filtered.map(pickup => (
          <Card key={pickup.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="font-bold text-gray-900 text-base">{pickup.wasteType} Waste</span>
                <Badge className={getPickupStatusColor(pickup.status)}>{getPickupStatusLabel(pickup.status)}</Badge>
              </div>
              <div className="text-xs text-gray-500 flex items-center gap-3">
                <span>📅 {pickup.scheduledDate}</span>
                <span>⏰ {pickup.scheduledTimeSlot}</span>
                <span>ID: {pickup.id}</span>
              </div>
              <div className="text-xs text-gray-600 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-gray-400" /> {pickup.address.line1}, {pickup.address.city}
              </div>
            </div>

            <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2 border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-100">
              <div className="text-right">
                <div className="text-sm font-extrabold text-gray-900">
                  {pickup.totalAmount > 0 ? formatCurrency(pickup.totalAmount) : 'Included in Plan'}
                </div>
                {pickup.collector && <div className="text-xs text-gray-500">Collector: {pickup.collector.name}</div>}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
