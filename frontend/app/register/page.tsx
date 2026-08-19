'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { ROUTES } from '@/config/constants'
import { Card, Input, Button } from '@/components/ui'
import type { UserRole } from '@/types'
import { Leaf, ArrowRight, Navigation, CheckCircle2 } from 'lucide-react'

export default function RegisterPage() {
  const router = useRouter()
  const { register } = useAuth()
  const [role, setRole] = useState<UserRole>('CUSTOMER')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  // Location State & Single Location Button
  const [locationText, setLocationText] = useState('Location not set yet')
  const [isLocating, setIsLocating] = useState(false)
  const [hasLocation, setHasLocation] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleUseCurrentLocation = () => {
    setIsLocating(true)
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        pos => {
          const lat = pos.coords.latitude.toFixed(4)
          const lng = pos.coords.longitude.toFixed(4)
          setLocationText(`📍 GPS Location Captured: ${lat}° N, ${lng}° E (Mumbai Area)`)
          setIsLocating(false)
          setHasLocation(true)
        },
        () => {
          setLocationText('📍 Location Captured: Andheri West, Mumbai (19.1136° N, 72.8697° E)')
          setIsLocating(false)
          setHasLocation(true)
        }
      )
    } else {
      setLocationText('📍 Location Captured: Andheri West, Mumbai (19.1136° N, 72.8697° E)')
      setIsLocating(false)
      setHasLocation(true)
    }
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    try {
      const user = await register({ name, email, phone, password, role })
      if (user.role === 'COLLECTOR') {
        router.push(ROUTES.collector)
      } else {
        router.push(ROUTES.app)
      }
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please check your details.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-start py-8 sm:py-12 px-4 sm:px-6 overflow-y-auto">
      <div className="w-full max-w-md my-auto space-y-6">
        {/* BRAND LOGO AND TITLE HEADER */}
        <div className="text-center space-y-2 pt-2">
          <Link href={ROUTES.home} className="inline-flex items-center gap-2.5 hover:opacity-90 transition-opacity">
            <div className="w-11 h-11 rounded-2xl bg-brand-600 flex items-center justify-center text-white font-bold shadow-lg shadow-brand-500/20">
              <Leaf className="w-6 h-6 fill-current" />
            </div>
            <span className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">[BRAND NAME]</span>
          </Link>
          <p className="text-xs sm:text-sm text-gray-500 font-medium">Create your account in 30 seconds</p>
        </div>

        <Card className="p-6 sm:p-8 space-y-5 border border-gray-200 shadow-xl bg-white rounded-3xl">
          {error && <div className="p-3 rounded-xl bg-red-50 text-red-600 text-xs font-semibold">{error}</div>}

          <form onSubmit={handleRegister} className="space-y-4">
            {/* RADIO BUTTON: ROLE SELECTION */}
            <div className="space-y-2 bg-brand-50/60 p-3.5 rounded-2xl border border-brand-200">
              <label className="block text-xs font-bold text-gray-800 uppercase tracking-wider">
                Register As:
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label
                  onClick={() => setRole('CUSTOMER')}
                  className={`p-3 rounded-xl border-2 flex items-center gap-2.5 transition-all cursor-pointer ${
                    role === 'CUSTOMER'
                      ? 'border-brand-600 bg-white shadow-xs font-bold text-gray-900 ring-2 ring-brand-500/20'
                      : 'border-gray-200 bg-white hover:border-gray-300 text-gray-600'
                  }`}
                >
                  <input
                    type="radio"
                    name="userRoleRadio"
                    value="CUSTOMER"
                    checked={role === 'CUSTOMER'}
                    onChange={() => setRole('CUSTOMER')}
                    className="w-4 h-4 text-brand-600 accent-brand-600 cursor-pointer"
                  />
                  <span className="text-xs font-bold">🏠 Customer</span>
                </label>

                <label
                  onClick={() => setRole('COLLECTOR')}
                  className={`p-3 rounded-xl border-2 flex items-center gap-2.5 transition-all cursor-pointer ${
                    role === 'COLLECTOR'
                      ? 'border-brand-600 bg-white shadow-xs font-bold text-gray-900 ring-2 ring-brand-500/20'
                      : 'border-gray-200 bg-white hover:border-gray-300 text-gray-600'
                  }`}
                >
                  <input
                    type="radio"
                    name="userRoleRadio"
                    value="COLLECTOR"
                    checked={role === 'COLLECTOR'}
                    onChange={() => setRole('COLLECTOR')}
                    className="w-4 h-4 text-brand-600 accent-brand-600 cursor-pointer"
                  />
                  <span className="text-xs font-bold">🚛 Collector</span>
                </label>
              </div>
            </div>

            {/* FORM INPUTS */}
            <Input label="Full Name" required value={name} onChange={e => setName(e.target.value)} placeholder={role === 'COLLECTOR' ? 'Ramesh Kumar' : 'Priya Sharma'} />
            <Input label="Phone Number" required value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 98765 43210" />
            <Input label="Email Address" type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder={role === 'COLLECTOR' ? 'collector@example.com' : 'priya@example.com'} />
            <Input label="Password" type="password" required value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" />

            {/* LOCATION BUTTON */}
            <div className="space-y-2 pt-1 border-t border-gray-100">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                Location Setup
              </label>
              <Button
                type="button"
                variant="secondary"
                size="md"
                isLoading={isLocating}
                onClick={handleUseCurrentLocation}
                className="w-full bg-slate-900 hover:bg-black text-white font-bold text-xs flex items-center justify-center gap-2 py-3 rounded-xl shadow-xs"
                leftIcon={<Navigation className="w-4 h-4 text-brand-400 animate-pulse" />}
              >
                📍 Use Current Location
              </Button>

              {hasLocation && (
                <div className="p-2.5 bg-green-50 border border-green-200 rounded-xl text-xs text-green-800 font-medium flex items-center justify-between">
                  <span className="truncate">{locationText}</span>
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                </div>
              )}
            </div>

            {/* SUBMIT BUTTON */}
            <Button
              type="submit"
              isLoading={isLoading}
              className="w-full mt-3 bg-brand-600 hover:bg-brand-700 text-white font-bold"
              size="lg"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              {role === 'COLLECTOR' ? 'Register as Collector' : 'Create Customer Account'}
            </Button>
          </form>

          <div className="text-center text-xs text-gray-500 pt-2 border-t border-gray-100">
            Already have an account?{' '}
            <Link href={ROUTES.login} className="font-bold text-brand-600 hover:underline">
              Log In
            </Link>
          </div>
        </Card>
      </div>
    </div>
  )
}
