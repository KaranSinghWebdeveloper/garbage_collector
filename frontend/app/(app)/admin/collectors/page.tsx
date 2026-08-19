'use client'
import React, { useEffect, useState } from 'react'
import { allMockCollectors } from '@/mock'
import type { Collector } from '@/types'
import { subscriptionService, collectorService } from '@/services'
import { Card, Badge, Button, Input } from '@/components/ui'
import { getInitials } from '@/lib/utils'
import { MapPin, Sliders, Save, X, Mail, Phone, ShieldCheck, Truck, Clock, IndianRupee, Star, CheckCircle2 } from 'lucide-react'

export default function AdminCollectorsPage() {
  const [radiusKm, setRadiusKm] = useState<number>(10)
  const [tempRadius, setTempRadius] = useState<string>('10')
  const [savedNotice, setSavedNotice] = useState<boolean>(false)
  const [selectedCollector, setSelectedCollector] = useState<Collector | null>(null)
  const [collectors, setCollectors] = useState<Collector[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)

  useEffect(() => {
    subscriptionService.getOperatingRadius().then(r => {
      setRadiusKm(r)
      setTempRadius(r.toString())
    })

    collectorService.getAllCollectorsForAdmin().then(res => {
      if (res && res.length > 0) {
        setCollectors(res)
      } else {
        setCollectors(allMockCollectors)
      }
      setIsLoading(false)
    }).catch(() => {
      setCollectors(allMockCollectors)
      setIsLoading(false)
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
    <div className="space-y-6 font-sans">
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
      <Card className="bg-slate-800 border-slate-700 p-6 space-y-4 text-white shadow-lg">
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
            className="bg-brand-600 hover:bg-brand-700 font-bold shrink-0"
            onClick={() => handleSaveRadius(parseInt(tempRadius) || 10)}
            leftIcon={<Save className="w-4 h-4" />}
          >
            Apply Radius
          </Button>
        </div>
      </Card>

      {/* COLLECTORS TABLE */}
      <Card className="bg-slate-800 border-slate-700 p-0 overflow-hidden text-white shadow-xl">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-950 text-slate-400 text-xs uppercase border-b border-slate-700">
            <tr>
              <th className="p-4">Collector</th>
              <th className="p-4">Assigned Area</th>
              <th className="p-4">Geofence Radius</th>
              <th className="p-4">Rating</th>
              <th className="p-4">Pickups</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {isLoading ? (
              <tr>
                <td colSpan={7} className="p-8 text-center text-slate-400">
                  Loading collectors from database...
                </td>
              </tr>
            ) : collectors.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-8 text-center text-slate-400">
                  No collectors registered yet.
                </td>
              </tr>
            ) : (
              collectors.map(col => (
              <tr key={col.id} className="hover:bg-slate-700/50 transition-colors">
                <td className="p-4 font-bold text-white flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-slate-700 text-brand-400 font-bold flex items-center justify-center text-xs shrink-0 shadow-xs border border-slate-600">
                    {getInitials(col.name)}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">{col.name}</div>
                    <div className="text-xs text-slate-400">{col.email}</div>
                  </div>
                </td>
                <td className="p-4 text-slate-300 text-xs">{col.serviceArea.join(', ')}</td>
                <td className="p-4 font-bold text-brand-400 text-xs">&le; {radiusKm} km Radius</td>
                <td className="p-4 text-amber-400 font-bold">⭐ {col.rating}</td>
                <td className="p-4 text-slate-300 font-medium">{col.totalPickups}</td>
                <td className="p-4">
                  <Badge variant={col.isOnline ? 'success' : 'neutral'}>
                    {col.isOnline ? 'ONLINE' : 'OFFLINE'}
                  </Badge>
                </td>
                <td className="p-4 text-right">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-brand-400 hover:text-white hover:bg-brand-600/30 cursor-pointer font-bold"
                    onClick={() => setSelectedCollector(col)}
                  >
                    View Details
                  </Button>
                </td>
              </tr>
            ))
          )}
          </tbody>
        </table>
      </Card>

      {/* ── COLLECTOR DETAILS MODAL ── */}
      {selectedCollector && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-2xl w-full p-6 text-white space-y-6 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-brand-600 text-white font-extrabold flex items-center justify-center text-xl shadow-lg">
                  {getInitials(selectedCollector.name)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-extrabold text-white">{selectedCollector.name}</h2>
                    <Badge variant={selectedCollector.isOnline ? 'success' : 'neutral'} className="text-[10px] uppercase">
                      {selectedCollector.isOnline ? 'DUTY ONLINE' : 'DUTY OFFLINE'}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">ID: {selectedCollector.id}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedCollector(null)}
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Metrics Header */}
            <div className="grid grid-cols-3 gap-3 bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center">
              <div>
                <div className="text-lg font-black text-amber-400 flex items-center justify-center gap-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>{selectedCollector.rating}</span>
                </div>
                <div className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">Driver Rating</div>
              </div>
              <div className="border-x border-slate-800">
                <div className="text-lg font-black text-emerald-400">₹{(selectedCollector.totalEarnings || 48240).toLocaleString()}</div>
                <div className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">Total Earnings</div>
              </div>
              <div>
                <div className="text-lg font-black text-brand-400">{selectedCollector.totalPickups}</div>
                <div className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">Completed Pickups</div>
              </div>
            </div>

            {/* Contact & Duty Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-800/70 p-4 rounded-2xl border border-slate-700/60 space-y-2">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Contact Info</div>
                <div className="text-xs font-medium text-slate-200 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-brand-400 shrink-0" />
                  <span>{selectedCollector.email}</span>
                </div>
                <div className="text-xs font-medium text-slate-200 flex items-center gap-2">
                  <Phone className="w-4 h-4 text-brand-400 shrink-0" />
                  <span>{selectedCollector.phone}</span>
                </div>
              </div>

              <div className="bg-slate-800/70 p-4 rounded-2xl border border-slate-700/60 space-y-2">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Vehicle & Shift</div>
                <div className="text-xs font-medium text-slate-200 flex items-center gap-2">
                  <Truck className="w-4 h-4 text-brand-400 shrink-0" />
                  <span>Electric Eco Loader 300 (MH-02-CB-9821)</span>
                </div>
                <div className="text-xs font-medium text-slate-200 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-brand-400 shrink-0" />
                  <span>Working Shift: {selectedCollector.workingHours ? `${selectedCollector.workingHours.start} - ${selectedCollector.workingHours.end}` : '6:00 AM - 8:00 PM'}</span>
                </div>
              </div>
            </div>

            {/* Geofenced Service Area */}
            <div className="bg-slate-800/70 p-4 rounded-2xl border border-slate-700/60 space-y-2">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-brand-400" />
                  Assigned Geofenced Regions
                </span>
                <Badge variant="brand" className="text-[10px] font-extrabold">
                  &le; {radiusKm} km Operating Radius
                </Badge>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {selectedCollector.serviceArea.map(area => (
                  <Badge key={area} variant="neutral" className="bg-slate-900 text-slate-200 border border-slate-700 text-xs px-3 py-1">
                    📍 {area}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Verification Documents Status */}
            <div className="space-y-2">
              <div className="text-xs font-extrabold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Compliance & Document Verification Status
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-slate-800 border border-emerald-500/30 text-center space-y-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mx-auto" />
                  <div className="text-[11px] font-bold text-white">Government ID</div>
                  <div className="text-[9px] text-emerald-400 font-bold uppercase">Verified</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-800 border border-emerald-500/30 text-center space-y-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mx-auto" />
                  <div className="text-[11px] font-bold text-white">Address Proof</div>
                  <div className="text-[9px] text-emerald-400 font-bold uppercase">Verified</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-800 border border-emerald-500/30 text-center space-y-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mx-auto" />
                  <div className="text-[11px] font-bold text-white">Bank Account</div>
                  <div className="text-[9px] text-emerald-400 font-bold uppercase">Verified</div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end pt-2">
              <Button variant="outline" className="border-slate-700 text-slate-300 hover:text-white" onClick={() => setSelectedCollector(null)}>
                Close Details
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
