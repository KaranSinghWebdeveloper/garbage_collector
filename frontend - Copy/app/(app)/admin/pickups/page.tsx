'use client'
import React, { useEffect, useState } from 'react'
import { pickupService } from '@/services'
import { Card, Badge, Button } from '@/components/ui'
import type { Pickup } from '@/types'

export default function AdminPickupsPage() {
  const [pickups, setPickups] = useState<Pickup[]>([])

  useEffect(() => {
    pickupService.getAllPickups().then(setPickups)
  }, [])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Pickup Control & Dispatch</h1>
        <p className="text-sm text-slate-400">Monitor live job queues, assign collectors, and resolve issues.</p>
      </div>

      <Card className="bg-slate-800 border-slate-700 p-0 overflow-hidden text-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-950 text-slate-400 text-xs uppercase border-b border-slate-700">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Category</th>
              <th className="p-4">Date / Slot</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {pickups.map(p => (
              <tr key={p.id} className="hover:bg-slate-700/50">
                <td className="p-4 font-mono text-xs text-brand-400 font-bold">{p.id}</td>
                <td className="p-4 font-bold">{p.wasteType}</td>
                <td className="p-4 text-slate-300 text-xs">{p.scheduledDate} ({p.scheduledTimeSlot})</td>
                <td className="p-4"><Badge variant="brand">{p.status}</Badge></td>
                <td className="p-4 text-right">
                  <Button variant="ghost" size="sm" className="text-slate-300">
                    Re-assign
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}
