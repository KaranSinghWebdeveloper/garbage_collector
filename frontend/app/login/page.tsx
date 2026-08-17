'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { ROUTES } from '@/config/constants'
import { Card, Input, Button } from '@/components/ui'
import { Leaf, ArrowRight, ShieldCheck } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuth()
  const [email, setEmail] = useState('customer@example.com')
  const [password, setPassword] = useState('Password123!')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (overrideEmail?: string) => {
    setIsLoading(true)
    setError('')
    try {
      const targetEmail = overrideEmail || email
      const user = await login(targetEmail, password)
      if (user.role === 'CUSTOMER') router.push(ROUTES.app)
      else if (user.role === 'COLLECTOR') router.push(ROUTES.collector)
      else if (user.role === 'ADMIN') router.push(ROUTES.admin)
    } catch (err: any) {
      setError(err.message || 'Invalid credentials or connection error')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-start py-8 sm:py-12 px-4 sm:px-6 overflow-y-auto">
      <div className="w-full max-w-md my-auto space-y-6">
        {/* Brand */}
        <div className="text-center space-y-2">
          <Link href={ROUTES.home} className="inline-flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center text-white font-bold">
              <Leaf className="w-5 h-5 fill-current" />
            </div>
            <span className="text-2xl font-extrabold text-gray-900 tracking-tight">[BRAND NAME]</span>
          </Link>
          <p className="text-sm text-gray-500 font-medium">Log in to your account</p>
        </div>

        {/* Demo Fast Logins Notice */}
        <Card className="p-4 bg-brand-50 border-brand-200">
          <div className="text-xs font-bold text-brand-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-brand-600" /> Fast Role Switch (Demo Accounts)
          </div>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => {
                setEmail('customer@example.com')
                setPassword('Password123!')
                handleLogin('customer@example.com')
              }}
              className="px-2 py-1.5 bg-white border border-brand-200 rounded-lg text-xs font-bold text-brand-800 hover:bg-brand-100 transition-colors"
            >
              Customer
            </button>
            <button
              onClick={() => {
                setEmail('collector@example.com')
                setPassword('Password123!')
                handleLogin('collector@example.com')
              }}
              className="px-2 py-1.5 bg-white border border-brand-200 rounded-lg text-xs font-bold text-brand-800 hover:bg-brand-100 transition-colors"
            >
              Collector
            </button>
            <button
              onClick={() => {
                setEmail('admin@example.com')
                setPassword('Password123!')
                handleLogin('admin@example.com')
              }}
              className="px-2 py-1.5 bg-white border border-brand-200 rounded-lg text-xs font-bold text-brand-800 hover:bg-brand-100 transition-colors"
            >
              Admin
            </button>
          </div>
        </Card>

        {/* Form */}
        <Card className="p-8 space-y-5">
          {error && <div className="p-3 rounded-xl bg-red-50 text-red-600 text-xs font-semibold">{error}</div>}
          <Input
            label="Email Address"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="••••••••"
          />
          <Button
            onClick={() => handleLogin()}
            isLoading={isLoading}
            className="w-full"
            size="lg"
            rightIcon={<ArrowRight className="w-4 h-4" />}
          >
            Log In
          </Button>

          <div className="text-center text-xs text-gray-500 pt-2">
            Don't have an account?{' '}
            <Link href={ROUTES.register} className="font-bold text-brand-600 hover:underline">
              Create Account
            </Link>
          </div>
        </Card>
      </div>
    </div>
  )
}
