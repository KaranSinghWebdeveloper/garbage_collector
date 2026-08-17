'use client'
import React from 'react'
import Link from 'next/link'
import { ROUTES } from '@/config/constants'
import { Card, Button, Avatar, Input } from '@/components/ui'
import { User, MapPin, CreditCard, Bell, Shield, LogOut } from 'lucide-react'

export default function ProfilePage() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900">My Account Profile</h1>
        <p className="text-sm text-gray-500">Manage personal info, address book, and notifications.</p>
      </div>

      <Card className="p-6 flex flex-col sm:flex-row items-center gap-6">
        <Avatar name="Priya Sharma" size="xl" />
        <div className="space-y-1 text-center sm:text-left">
          <h2 className="text-xl font-bold text-gray-900">Priya Sharma</h2>
          <p className="text-xs text-gray-500">priya@example.com · +91 98765 43210</p>
          <div className="pt-2">
            <span className="px-3 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-bold">
              Standard Subscriber
            </span>
          </div>
        </div>
      </Card>

      <Card className="p-6 space-y-4">
        <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-3">Personal Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Full Name" defaultValue="Priya Sharma" />
          <Input label="Phone Number" defaultValue="+91 98765 43210" />
          <Input label="Email Address" defaultValue="customer@example.com" />
          <Input label="City" defaultValue="Mumbai, Maharashtra" />
        </div>
        <div className="pt-2">
          <Button size="md">Save Profile</Button>
        </div>
      </Card>

      <div className="pt-4 flex justify-end">
        <Link href={ROUTES.login}>
          <Button variant="danger" leftIcon={<LogOut className="w-4 h-4" />}>
            Log Out
          </Button>
        </Link>
      </div>
    </div>
  )
}
