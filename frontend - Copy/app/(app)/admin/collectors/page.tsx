'use client'
import React, { useEffect, useState } from 'react'
import { allMockCollectors } from '@/mock'
import { subscriptionService } from '@/services'
import { Card, Badge, Button, Input } from '@/components/ui'
import { MapPin, Sliders, CheckCircle2, Save } from 'lucide-react'

export default function AdminCollectorsPage() {
  const [radiusKm, setRadiusKm] = useState<number>(10)
  const [tempRadius, setTempRadius] = useState<string>('10')
  const [savedNotice, setSavedNotice] = useState<boolean>(false)

  useEffect(() => {
    subscriptionService.getOperatingRadius().then(r => {
      setRadiusKm(r)
      setTempRadius(r.toString())
    })
  }, [])

  const handleSaveRadius = async (newRad: number) => {
    await subscriptionService.setOperatingRadius(newRad)
    setRadiusKm(newRad)
    setTempRadius(newRad.toString())
    setSavedNotice(true)
    setTimeout(() => setSavedNotice(false), 3000)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Collector Fleet & Geofence Settings</h1>
          <p className="text-sm text-slate-400">Manage collector operating radius, verify documents, and assign fleets.</p>
        </div>

        {savedNotice && (
          <Badge variant="success" className="animate-pulse py-2 px-4 text-xs font-bold">
            ✓ Collector Radius Saved to {radiusKm} km!
          </Badge>
        )}
      </div>

      {/* ⚙️ ADMIN COLLECTOR OPERATING RADIUS CONTROL CARD */}
      <Card className="bg-slate-800 border-slate-700 p-6 space-y-4 text-white">
        <div className="flex items-center justify-between border-b border-slate-700 pb-3">
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-brand-400" />
            <h2 className="text-lg font-bold">Collector Geofenced Operating Radius (km)</h2>
          </div>
          <Badge variant="brand" className="text-xs font-extrabold px-3 py-1">
            Current: {radiusKm} KM
          </Badge>
        </div>

        <p className="text-xs text-slate-300">
          Set the maximum distance radius in kilometers. All active daily household subscription tasks within this radius will automatically appear on all collectors' dashboards in that region.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <span className="text-xs font-bold text-slate-400">Quick Select Radius:</span>
          {[5, 10, 15, 20, 25].map(kms => (
            <button
              key={kms}
              onClick={() => handleSaveRadius(kms)}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                radiusKm === kms
                  ? 'bg-brand-600 text-white shadow-lg border-2 border-brand-400'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {kms} km Radius
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 pt-2 max-w-sm">
          <Input
            type="number"
            value={tempRadius}
            onChange={e => setTempRadius(e.target.value)}
            placeholder="Custom km e.g. 10"
            className="bg-slate-900 border-slate-700 text-white text-sm"
          />
          <Button
            size="sm"
            className="bg-brand-600 hover:bg-brand-700 font-bold"
            onClick={() => handleSaveRadius(parseInt(tempRadius) || 10)}
            leftIcon={<Save className="w-4 h-4" />}
          >
            Apply Radius
          </Button>
        </div>
      </Card>

      {/* COLLECTORS TABLE */}
      <Card className="bg-slate-800 border-slate-700 p-0 overflow-hidden text-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-950 text-slate-400 text-xs uppercase border-b border-slate-700">
            <tr>
              <th className="p-4">Collector</th>
              <th className="p-4">Assigned Area</th>
              <th className="p-4">Geofence Radius</th>
              <th className="p-4">Rating</th>
              <th className="p-4">Pickups</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {allMockCollectors.map(col => (
              <tr key={col.id} className="hover:bg-slate-700/50">
                <td className="p-4 font-bold text-white flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-slate-700 text-brand-400 font-bold flex items-center justify-center text-xs">
                    {col.name.split(' ').map(n=>n[0]).join('')}
                  </div>
                  <span>{col.name}</span>
                </td>
                <td className="p-4 text-slate-300 text-xs">{col.serviceArea.join(', ')}</td>
                <td className="p-4 font-bold text-brand-400 text-xs">&le; {radiusKm} km Radius</td>
                <td className="p-4 text-amber-400 font-bold">⭐ {col.rating}</td>
                <td className="p-4 text-slate-300">{col.totalPickups}</td>
                <td className="p-4">
                  <Badge variant={col.isOnline ? 'success' : 'secondary'}>
                    {col.isOnline ? 'ONLINE' : 'OFFLINE'}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}
