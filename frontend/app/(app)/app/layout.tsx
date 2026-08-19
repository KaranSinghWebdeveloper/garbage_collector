'use client'
import React, { useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { ROUTES } from '@/config/constants'
import { cn } from '@/lib/utils'
import { useAuth } from '@/context/AuthContext'
import {
  Home,
  Clock,
  CalendarCheck,
  Recycle,
  CreditCard,
  User as UserIcon,
  Leaf,
  PlusCircle,
  LogOut,
  Bell,
  Loader2,
} from 'lucide-react'

const NAV_ITEMS = [
  { label: 'Home', href: ROUTES.app, icon: Home },
  { label: 'Pickups', href: ROUTES.appPickups, icon: Clock },
  { label: 'Daily Plan', href: ROUTES.appDailyPlan, icon: CalendarCheck },
  { label: 'Recycle', href: ROUTES.appRecycle, icon: Recycle },
  { label: 'Payments', href: ROUTES.appPayments, icon: CreditCard },
  { label: 'Profile', href: ROUTES.appProfile, icon: UserIcon },
]

export default function CustomerAppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const { user, isLoading, logout } = useAuth()

  useEffect(() => {
    if (!isLoading && user) {
      if (user.role === 'ADMIN') {
        router.replace(ROUTES.admin)
      } else if (user.role === 'COLLECTOR') {
        router.replace(ROUTES.collector)
      }
    }
  }, [user, isLoading, router])

  if (isLoading || (user && user.role !== 'CUSTOMER')) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center text-gray-900 space-y-4 font-sans">
        <Loader2 className="w-10 h-10 text-brand-600 animate-spin" />
        <p className="text-sm font-bold text-gray-500">Verifying Customer Access...</p>
      </div>
    )
  }

  const handleLogout = async () => {
    await logout()
    router.push(ROUTES.login)
  }

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
    : 'PS'

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      {/* ── DESKTOP SIDEBAR ────────────────────────────────────────────── */}
      <aside className="hidden lg:flex w-64 flex-col fixed inset-y-0 bg-white border-r border-gray-200 z-30">
        <div className="h-20 px-6 flex items-center justify-between border-b border-gray-100">
          <Link href={ROUTES.app} className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white font-bold">
              <Leaf className="w-4 h-4 fill-current" />
            </div>
            <span className="text-lg font-extrabold text-gray-900 tracking-tight">[BRAND NAME]</span>
          </Link>
        </div>

        {/* Quick Request Button */}
        <div className="p-4">
          <Link href={ROUTES.requestPickup}>
            <button className="w-full btn-primary py-3 flex items-center justify-center gap-2 text-sm font-bold shadow-green cursor-pointer">
              <PlusCircle className="w-4 h-4" /> Request Pickup
            </button>
          </Link>
        </div>

        {/* Links */}
        <nav className="flex-1 px-4 space-y-1.5 py-2">
          {NAV_ITEMS.map(item => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all',
                  isActive
                    ? 'bg-brand-50 text-brand-700 font-bold'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                )}
              >
                <Icon className={cn('w-5 h-5', isActive ? 'text-brand-600' : 'text-gray-400')} />
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* User Footer */}
        <div className="p-4 border-t border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-brand-100 text-brand-800 font-bold flex items-center justify-center text-xs">
              {initials}
            </div>
            <div className="text-xs">
              <div className="font-bold text-gray-900">{user?.name || 'Priya Sharma'}</div>
              <div className="text-gray-500">{user?.email || 'Customer Account'}</div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="text-gray-400 hover:text-red-500 p-1.5 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
            title="Log Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* ── MAIN CONTENT CONTAINER ────────────────────────────────────── */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen pb-20 lg:pb-8">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-brand-100 text-brand-800 uppercase tracking-wider">
              Customer Portal
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-xl text-gray-400 hover:text-gray-600 hover:bg-gray-100 relative cursor-pointer">
              <Bell className="w-5 h-5" />
              <span className="w-2 h-2 rounded-full bg-red-500 absolute top-1.5 right-1.5 ring-2 ring-white" />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>

      {/* ── MOBILE BOTTOM NAVIGATION ──────────────────────────────────── */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 bg-white border-t border-gray-200 z-40 flex items-center justify-around h-16 px-2 shadow-lg">
        {NAV_ITEMS.map(item => {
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
              <Icon className={cn('w-5 h-5 mb-0.5', isActive ? 'text-brand-600' : 'text-gray-400')} />
              {item.label}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
