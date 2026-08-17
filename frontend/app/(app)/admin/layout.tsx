'use client'
import React from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { ROUTES } from '@/config/constants'
import { cn } from '@/lib/utils'
import { useAuth } from '@/context/AuthContext'
import {
  LayoutDashboard,
  Users,
  Truck,
  Package,
  Calendar,
  CreditCard,
  BarChart3,
  Leaf,
  LogOut,
} from 'lucide-react'

const ADMIN_NAV = [
  { label: 'Overview', href: ROUTES.admin, icon: LayoutDashboard },
  { label: 'Customers', href: ROUTES.adminCustomers, icon: Users },
  { label: 'Collectors', href: ROUTES.adminCollectors, icon: Truck },
  { label: 'Pickups', href: ROUTES.adminPickups, icon: Package },
  { label: 'Subscriptions', href: ROUTES.adminSubscriptions, icon: Calendar },
  { label: 'Payments', href: ROUTES.adminPayments, icon: CreditCard },
  { label: 'Reports', href: ROUTES.adminReports, icon: BarChart3 },
]

export default function AdminAppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout } = useAuth()

  const handleLogout = async () => {
    await logout()
    router.push(ROUTES.login)
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Top Admin Navbar */}
      <header className="h-16 bg-slate-900/90 backdrop-blur border-b border-slate-800 px-6 flex items-center justify-between sticky top-0 z-40 w-full shrink-0">
        <Link href={ROUTES.home} className="flex items-center gap-2.5 hover:opacity-90 transition-opacity">
          <div className="w-8 h-8 rounded-xl bg-brand-600 flex items-center justify-center text-white font-bold shadow-md shadow-brand-600/20">
            <Leaf className="w-4 h-4 fill-current" />
          </div>
          <span className="text-lg font-extrabold text-white tracking-tight">[BRAND NAME] Admin</span>
        </Link>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-slate-800 text-brand-400 font-bold flex items-center justify-center text-xs border border-slate-700">
              AD
            </div>
            <span className="text-xs font-semibold text-slate-300 hidden sm:inline">
              {user?.name || 'Admin Console'}
            </span>
          </div>
          <button
            onClick={handleLogout}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            title="Log Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Body Container */}
      <div className="flex-1 flex w-full min-h-[calc(100vh-4rem)] bg-slate-950">
        {/* Desktop Sticky Sidebar */}
        <aside className="hidden lg:block w-64 bg-slate-900 border-r border-slate-800 p-4 space-y-1.5 shrink-0 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
          {ADMIN_NAV.map(item => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all',
                  isActive
                    ? 'bg-brand-600 text-white font-bold shadow-md shadow-brand-600/30'
                    : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-100'
                )}
              >
                <Icon className={cn('w-5 h-5', isActive ? 'text-white' : 'text-slate-400')} />
                {item.label}
              </Link>
            )
          })}
        </aside>

        {/* Admin Content Viewport */}
        <main className="flex-1 p-6 sm:p-8 min-w-0 bg-slate-950 overflow-y-auto">
          <div className="max-w-7xl mx-auto space-y-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
