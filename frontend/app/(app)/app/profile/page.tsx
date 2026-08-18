'use client'
import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { ROUTES } from '@/config/constants'
import { Card, Button, Avatar, Input } from '@/components/ui'
import { useAuth } from '@/context/AuthContext'
import { customerService } from '@/services'
import { MapPin, LogOut, CheckCircle2 } from 'lucide-react'

export default function ProfilePage() {
  const router = useRouter()
  const { user, logout } = useAuth()
  const [name, setName] = useState(user?.name || 'Priya Sharma')
  const [phone, setPhone] = useState(user?.phone || '+919876543210')
  const [isSaving, setIsSaving] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)

  useEffect(() => {
    if (user) {
      setName(user.name)
      setPhone(user.phone || '+919876543210')
    }
  }, [user])

  const handleSave = async () => {
    setIsSaving(true)
    setSaveSuccess(false)
    try {
      await customerService.updateProfile(user?.id, { name, phone })
      setSaveSuccess(true)
      setTimeout(() => setSaveSuccess(false), 3000)
    } finally {
      setIsSaving(false)
    }
  }

  const handleLogout = async () => {
    await logout()
    router.push(ROUTES.login)
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900">My Account Profile</h1>
        <p className="text-sm text-gray-500">Manage personal info, doorstep address, and subscriptions.</p>
      </div>

      <Card className="p-6 flex flex-col sm:flex-row items-center gap-6">
        <Avatar name={name || 'Customer'} size="xl" />
        <div className="space-y-1 text-center sm:text-left">
          <h2 className="text-xl font-bold text-gray-900">{name}</h2>
          <p className="text-xs text-gray-500">{user?.email || 'customer@example.com'} · {phone}</p>
          <div className="pt-2">
            <span className="px-3 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-bold uppercase">
              {user?.role || 'CUSTOMER'} SUBSCRIBER
            </span>
          </div>
        </div>
      </Card>

      <Card className="p-6 space-y-4">
        <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-3">Personal Details</h3>
        {saveSuccess && (
          <div className="p-3 rounded-xl bg-green-50 text-green-700 text-xs font-bold flex items-center gap-2 border border-green-200">
            <CheckCircle2 className="w-4 h-4" /> Profile updated successfully!
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Full Name" value={name} onChange={e => setName(e.target.value)} />
          <Input label="Phone Number" value={phone} onChange={e => setPhone(e.target.value)} />
          <Input label="Email Address" value={user?.email || 'customer@example.com'} disabled />
          <Input label="Default City" defaultValue="Mumbai, Maharashtra" disabled />
        </div>
        <div className="pt-2">
          <Button size="md" onClick={handleSave} isLoading={isSaving}>
            Save Profile
          </Button>
        </div>
      </Card>

      {/* Doorstep Address Book Card */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <h3 className="text-lg font-bold text-gray-900">Doorstep Address Book</h3>
          <Button variant="outline" size="sm">
            + Add New Address
          </Button>
        </div>
        <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 flex items-center justify-between">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-bold text-gray-900">Home Address (Default)</div>
              <div className="text-xs text-gray-500 mt-0.5">Flat 402, Green Valley Apartments, Off Link Road</div>
              <div className="text-xs text-gray-500">Andheri West, Mumbai, Maharashtra - 400053</div>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-brand-100 text-brand-800 text-[10px] font-extrabold">
            DEFAULT
          </span>
        </div>
      </Card>

      <div className="pt-4 flex justify-end">
        <Button variant="danger" onClick={handleLogout} leftIcon={<LogOut className="w-4 h-4" />}>
          Log Out
        </Button>
      </div>
    </div>
  )
}
