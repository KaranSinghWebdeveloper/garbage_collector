'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { ROUTES } from '@/config/constants'
import { subscriptionService } from '@/services'
import { Card, Avatar, Button, Badge, Input, LocationPicker } from '@/components/ui'
import type { LocationData } from '@/types'
import { ShieldCheck, LogOut, Truck, Sliders, Save, CheckCircle2, CreditCard } from 'lucide-react'

export default function CollectorProfilePage() {
  const [vehicleType, setVehicleType] = useState('AUTO_RICKSHAW')
  const [shift, setShift] = useState('MORNING')
  const [radiusKm, setRadiusKm] = useState(10)
  const [aadhaarStatus, setAadhaarStatus] = useState('Verified ✓')
  const [bankAccount, setBankAccount] = useState('HDFC Bank •••• 4421')
  const [savedNotice, setSavedNotice] = useState(false)

  const [hubLocation, setHubLocation] = useState<LocationData>({
    addressLine1: '304, Green Valley Apartments',
    addressLine2: 'Off Link Road',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400058',
    lat: 19.1136,
    lng: 72.8697,
    areaName: 'Andheri West Fleet Hub, Mumbai',
  })

  const handleSaveProfile = async () => {
    await subscriptionService.setOperatingRadius(radiusKm)
    setSavedNotice(true)
    setTimeout(() => setSavedNotice(false), 3000)
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Collector Fleet Profile & Onboarding Details</h1>
          <p className="text-sm text-gray-500">Manage vehicle details, document verifications, operating radius, and payout bank accounts.</p>
        </div>

        {savedNotice && (
          <Badge variant="success" className="animate-bounce px-4 py-2 text-xs font-bold">
            ✓ Collector Details Saved!
          </Badge>
        )}
      </div>

      {/* Profile Header */}
      <Card className="p-6 flex flex-col sm:flex-row items-center justify-between gap-6 bg-gradient-to-r from-slate-900 to-slate-800 text-white">
        <div className="flex items-center gap-5">
          <Avatar name="Ramesh Kumar" size="xl" className="bg-brand-600 font-extrabold text-white text-xl" />
          <div>
            <h2 className="text-xl font-bold">Ramesh Kumar</h2>
            <p className="text-xs text-slate-300">collector@example.com · +91 55566 77788</p>
            <div className="flex items-center gap-2 pt-2">
              <Badge variant="success">Verified Fleet Collector ✓</Badge>
              <Badge variant="brand">⭐ 4.9 Rating (218 Pickups)</Badge>
            </div>
          </div>
        </div>
        <Link href={ROUTES.login}>
          <Button variant="danger" size="sm" leftIcon={<LogOut className="w-4 h-4" />}>
            Log Out
          </Button>
        </Link>
      </Card>

      {/* Fleet Vehicle & Operating Shift Settings */}
      <Card className="p-6 space-y-5">
        <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
          <Truck className="w-5 h-5 text-brand-600" />
          <h2 className="text-lg font-bold text-gray-900">Vehicle & Shift Setup</h2>
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">Fleet Vehicle Type</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { id: 'AUTO_RICKSHAW', label: '🛺 Auto Rickshaw', desc: 'Three Wheeler' },
              { id: 'PICKUP_TRUCK', label: '🛻 Tata Ace', desc: 'Mini Truck' },
              { id: 'E_RICKSHAW', label: '⚡ E-Rickshaw', desc: 'Electric Fleet' },
              { id: 'BICYCLE', label: '🚲 Bicycle', desc: 'Local Short Range' },
            ].map(v => (
              <button
                key={v.id}
                type="button"
                onClick={() => setVehicleType(v.id)}
                className={`p-3 rounded-xl border-2 text-center transition-all cursor-pointer ${
                  vehicleType === v.id ? 'border-brand-600 bg-brand-50 text-brand-900 font-bold shadow-xs' : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <span className="text-xs font-bold block">{v.label}</span>
                <span className="text-[10px] text-gray-500 block">{v.desc}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-gray-700">Preferred Shift Timing</label>
            <select
              value={shift}
              onChange={e => setShift(e.target.value)}
              className="w-full p-3 rounded-xl border border-gray-200 bg-white text-xs font-semibold"
            >
              <option value="MORNING">Morning Shift (6:00 AM – 2:00 PM)</option>
              <option value="AFTERNOON">Afternoon Shift (12:00 PM – 8:00 PM)</option>
              <option value="FULLDAY">Full Day (6:00 AM – 8:00 PM)</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-semibold text-gray-700">Service Radius Coverage (km)</label>
            <select
              value={radiusKm}
              onChange={e => setRadiusKm(parseInt(e.target.value))}
              className="w-full p-3 rounded-xl border border-gray-200 bg-white text-xs font-semibold text-brand-700 font-bold"
            >
              <option value={5}>5 km Radius</option>
              <option value={10}>10 km Radius (Recommended)</option>
              <option value={15}>15 km Radius</option>
              <option value={20}>20 km Radius</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Fleet Operating Hub Location */}
      <Card className="p-6 space-y-4">
        <LocationPicker
          label="Registered Fleet Hub Location"
          helperText="This location serves as your primary starting base to filter daily household subscription pickups within your radius."
          value={hubLocation}
          onChange={setHubLocation}
        />
      </Card>

      {/* Documents & Payout Bank Details */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
          <ShieldCheck className="w-5 h-5 text-green-600" />
          <h2 className="text-lg font-bold text-gray-900">Verification & Payout Details</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-1">
            <span className="text-xs text-gray-500 font-semibold">Government ID Verification</span>
            <div className="flex items-center justify-between pt-1">
              <span className="font-bold text-gray-900 text-sm">Aadhaar Card</span>
              <Badge variant="success">Verified ✓</Badge>
            </div>
          </div>

          <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-1">
            <span className="text-xs text-gray-500 font-semibold">Weekly Direct Payout Account</span>
            <div className="flex items-center justify-between pt-1">
              <span className="font-bold text-gray-900 text-sm flex items-center gap-1">
                <CreditCard className="w-4 h-4 text-brand-600" /> {bankAccount}
              </span>
              <span className="text-xs font-bold text-brand-600 cursor-pointer hover:underline">Edit</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end pt-2">
        <Button
          size="lg"
          className="bg-brand-600 hover:bg-brand-700 text-white font-bold px-8"
          onClick={handleSaveProfile}
          leftIcon={<Save className="w-4 h-4" />}
        >
          Save Dashboard Profile Settings
        </Button>
      </div>
    </div>
  )
}
