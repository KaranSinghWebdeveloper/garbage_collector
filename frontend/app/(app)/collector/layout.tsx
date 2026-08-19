'use client'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { ROUTES } from '@/config/constants'
import { cn } from '@/lib/utils'
import { useAuth } from '@/context/AuthContext'
import {
  Truck,
  Briefcase,
  MapPin,
  DollarSign,
  User,
  Leaf,
  LogOut,
  Loader2,
} from 'lucide-react'

const COLLECTOR_NAV = [
  { label: 'Dashboard', href: ROUTES.collector, icon: Truck },
  { label: 'Jobs & Tasks', href: ROUTES.collectorJobs, icon: Briefcase },
  { label: 'Route Map', href: ROUTES.collectorMap, icon: MapPin },
  { label: 'Earnings', href: ROUTES.collectorEarnings, icon: DollarSign },
  { label: 'Fleet Profile', href: ROUTES.collectorProfile, icon: User },
]

export default function CollectorAppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const { user, isLoading, logout } = useAuth()
  const [isOnline, setIsOnline] = useState(true)

  useEffect(() => {
    if (!isLoading && user) {
      if (user.role === 'ADMIN') {
        router.replace(ROUTES.admin)
      } else if (user.role === 'CUSTOMER') {
        router.replace(ROUTES.app)
      }
    }
  }, [user, isLoading, router])

  if (isLoading || (user && user.role !== 'COLLECTOR')) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center text-white space-y-4 font-sans">
        <Loader2 className="w-10 h-10 text-brand-400 animate-spin" />
        <p className="text-sm font-bold text-slate-300">Verifying Collector Access...</p>
      </div>
    )
  }

  const handleLogout = async () => {
    await logout()
    router.push(ROUTES.login)
  }

  return (
    <div className="min-h-screen bg-slate-50 text-gray-900 flex flex-col font-sans">
      {/* Top Collector Header */}
      <header className="h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-40 w-full shrink-0 shadow-xs">
        <div className="flex items-center gap-4">
          <Link href={ROUTES.collector} className="flex items-center gap-2.5 hover:opacity-90 transition-opacity">
            <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center text-white font-bold shadow-md shadow-brand-500/20">
              <Leaf className="w-5 h-5 fill-current" />
            </div>
            <span className="text-lg font-extrabold text-gray-900 tracking-tight">[BRAND NAME] Collector</span>
          </Link>
        </div>

        <div className="flex items-center gap-3">
          {/* Duty Status Toggle Button */}
          <button
            onClick={() => setIsOnline(!isOnline)}
            className={cn(
              'px-3 py-1.5 rounded-full text-xs font-extrabold flex items-center gap-1.5 transition-all cursor-pointer border shadow-xs',
              isOnline
                ? 'bg-green-50 text-green-700 border-green-300 hover:bg-green-100'
                : 'bg-gray-100 text-gray-600 border-gray-300 hover:bg-gray-200'
            )}
          >
            <span className={cn('w-2 h-2 rounded-full', isOnline ? 'bg-green-500 animate-pulse' : 'bg-gray-400')} />
            {isOnline ? 'DUTY ONLINE' : 'DUTY OFFLINE'}
          </button>

          <button
            onClick={handleLogout}
            className="p-2 rounded-xl text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors cursor-pointer"
            title="Log Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 flex w-full min-h-[calc(100vh-4rem)] bg-slate-50">
        {/* Desktop Sticky Sidebar */}
        <aside className="hidden lg:block w-64 bg-white border-r border-gray-200 p-4 space-y-1.5 shrink-0 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="px-3 py-2 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
            Driver Navigation
          </div>
          {COLLECTOR_NAV.map(item => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all',
                  isActive
                    ? 'bg-brand-600 text-white font-bold shadow-md shadow-brand-500/20'
                    : 'text-gray-600 hover:bg-slate-100 hover:text-gray-900'
                )}
              >
                <Icon className={cn('w-5 h-5', isActive ? 'text-white' : 'text-gray-400')} />
                {item.label}
              </Link>
            )
          })}
        </aside>

        {/* Collector Content Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0 bg-slate-50 overflow-y-auto pb-24 lg:pb-8">
          <div className="max-w-5xl mx-auto space-y-6">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Driver Bottom Bar */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 bg-white border-t border-gray-200 z-40 flex items-center justify-around h-16 px-2 shadow-lg">
        {COLLECTOR_NAV.map(item => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center justify-center w-full h-full text-[10px] font-semibold transition-colors',
                isActive ? 'text-brand-600 font-bold' : 'text-gray-500'
              )}
            >
              <Icon className="w-5 h-5 mb-0.5" />
              {item.label}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
