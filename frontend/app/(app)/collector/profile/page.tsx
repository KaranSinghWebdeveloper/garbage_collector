'use client'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { ROUTES } from '@/config/constants'
import { subscriptionService, collectorService } from '@/services'
import { useAuth } from '@/context/AuthContext'
import { Card, Avatar, Button, Badge, Input, LocationPicker } from '@/components/ui'
import type { LocationData, User } from '@/types'
import { ShieldCheck, LogOut, Truck, Save, CreditCard, Edit3, X } from 'lucide-react'

export default function CollectorProfilePage() {
  const { user, logout, updateUser } = useAuth()
  const [vehicleNumber, setVehicleNumber] = useState('MH-02-AZ-9988')
  const [vehicleType, setVehicleType] = useState('AUTO_RICKSHAW')
  const [shift, setShift] = useState('MORNING')
  const [radiusKm, setRadiusKm] = useState(10)
  const [bankAccount, setBankAccount] = useState('HDFC Bank •••• 4421')
  const [savedNotice, setSavedNotice] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [nameInput, setNameInput] = useState(user?.name || 'Ramesh Kumar')
  const [phoneInput, setPhoneInput] = useState(user?.phone || '+919876543210')

  const [hubLocation, setHubLocation] = useState<LocationData>({
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    pincode: '',
    lat: 0,
    lng: 0,
    areaName: '',
  })

  useEffect(() => {
    async function loadCollectorProfile() {
      const p = await collectorService.getProfile()
      if (p) {
        if (p.vehicleNumber) setVehicleNumber(p.vehicleNumber)
        if (p.vehicleType) setVehicleType(p.vehicleType)
        if (p.name) setNameInput(p.name)
        else if (user?.name) setNameInput(user.name)
        if (p.phone) setPhoneInput(p.phone)
        else if (user?.phone) setPhoneInput(user.phone)
        if (p.shiftPreference) setShift(p.shiftPreference)
        if (p.hubAddress || p.hubLat) {
          setHubLocation({
            addressLine1: p.hubAddress || '',
            addressLine2: '',
            city: '',
            state: '',
            pincode: '',
            lat: p.hubLat || 0,
            lng: p.hubLng || 0,
            areaName: p.hubAddress || (p.hubLat ? `GPS (${p.hubLat.toFixed(4)}, ${p.hubLng?.toFixed(4)})` : ''),
          })
        }
      }
    }
    loadCollectorProfile()
  }, [user])

  const handleSaveProfile = async () => {
    setIsSubmitting(true)
    try {
      const hubAddressStr = hubLocation.addressLine1
        ? [hubLocation.addressLine1, hubLocation.addressLine2, hubLocation.city, hubLocation.state, hubLocation.pincode].filter(Boolean).join(', ')
        : hubLocation.areaName || ''

      const updated = await collectorService.updateProfile({
        vehicle_number: vehicleNumber,
        vehicle_type: vehicleType,
        name: nameInput,
        phone: phoneInput,
        shift_preference: shift,
        hub_address: hubAddressStr,
        hub_lat: hubLocation.lat || undefined,
        hub_lng: hubLocation.lng || undefined,
      })

      if (updated) {
        updateUser({ name: nameInput, phone: phoneInput })
      }

      setSavedNotice(true)
      setIsEditing(false)
      setTimeout(() => setSavedNotice(false), 4000)
    } catch (err: any) {
      alert(`Failed to save profile: ${err?.message || 'Please check your connection and try again.'}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleLogout = async () => {
    await logout()
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Collector Fleet Profile & Onboarding Details</h1>
          <p className="text-sm text-gray-500">Manage vehicle details, driver verification, operating radius, and payout accounts.</p>
        </div>

        {savedNotice && (
          <Badge variant="success" className="animate-bounce px-4 py-2 text-xs font-bold">
            ✓ Collector Details Updated!
          </Badge>
        )}
      </div>

      {/* Profile Header Card */}
      <Card className="p-6 flex flex-col sm:flex-row items-center justify-between gap-6 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white shadow-xl">
        <div className="flex items-center gap-5">
          <Avatar name={user?.name || nameInput} size="xl" className="bg-brand-600 font-extrabold text-white text-xl ring-4 ring-brand-400/30" />
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold">{user?.name || nameInput}</h2>
              <button
                onClick={() => setIsEditing(true)}
                className="text-xs bg-slate-700 hover:bg-slate-600 px-2.5 py-1 rounded-lg text-slate-200 font-semibold flex items-center gap-1 transition-colors cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" /> Edit Profile
              </button>
            </div>
            <p className="text-xs text-slate-300">{user?.email || 'collector@example.com'} · {user?.phone || phoneInput}</p>
            <div className="flex items-center gap-2 pt-1.5">
              <Badge variant="success">Verified Fleet Driver ✓</Badge>
              <Badge variant="brand">⭐ 4.9 Rating (218 Pickups)</Badge>
            </div>
          </div>
        </div>
        <button onClick={handleLogout} className="cursor-pointer">
          <Button variant="danger" size="sm" leftIcon={<LogOut className="w-4 h-4" />}>
            Log Out
          </Button>
        </button>
      </Card>

      {/* Edit Modal */}
      {isEditing && (
        <Card className="p-6 space-y-4 border-2 border-brand-500 bg-white shadow-2xl relative animate-fadeIn">
          <button
            onClick={() => setIsEditing(false)}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
            <Edit3 className="w-5 h-5 text-brand-600" />
            <h2 className="text-lg font-bold text-gray-900">Edit Personal & Vehicle Information</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              value={nameInput}
              onChange={e => setNameInput(e.target.value)}
              placeholder="Driver Name"
            />
            <Input
              label="Phone Number"
              value={phoneInput}
              onChange={e => setPhoneInput(e.target.value)}
              placeholder="+91 98765 43210"
            />
            <Input
              label="Vehicle Registration Number"
              value={vehicleNumber}
              onChange={e => setVehicleNumber(e.target.value)}
              placeholder="MH-02-AZ-9988"
            />
            <Input
              label="Vehicle Model / Type"
              value={vehicleType}
              onChange={e => setVehicleType(e.target.value)}
              placeholder="Electric Mini Van"
            />
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-gray-100">
            <Button variant="outline" size="md" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
            <Button
              size="md"
              className="bg-brand-600 hover:bg-brand-700 text-white font-bold"
              isLoading={isSubmitting}
              onClick={handleSaveProfile}
              leftIcon={<Save className="w-4 h-4" />}
            >
              Save Profile Changes
            </Button>
          </div>
        </Card>
      )}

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
            <label className="block text-xs font-semibold text-gray-700">
              Service Radius Coverage
              <span className="ml-2 text-[10px] font-normal text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">(Admin-configured)</span>
            </label>
            <div className="w-full p-3 rounded-xl border border-gray-100 bg-gray-50 text-xs font-bold text-brand-700 flex items-center gap-2">
              <span>📍 {radiusKm} km radius</span>
              <span className="text-gray-400 font-normal text-[10px]">— set by admin</span>
            </div>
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
            </div>
          </div>
        </div>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end pt-2">
        <Button
          size="lg"
          className="bg-brand-600 hover:bg-brand-700 text-white font-bold px-8"
          isLoading={isSubmitting}
          onClick={handleSaveProfile}
          leftIcon={<Save className="w-4 h-4" />}
        >
          Save Dashboard Profile Settings
        </Button>
      </div>
    </div>
  )
}
