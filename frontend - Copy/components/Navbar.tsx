'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { ROUTES } from '@/config/constants'
import { Button } from '@/components/ui'
import { Menu, X, Leaf } from 'lucide-react'

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 w-full glass border-b border-gray-100/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href={ROUTES.home} className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center text-white shadow-green group-hover:scale-105 transition-transform">
            <Leaf className="w-5 h-5 fill-current" />
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tight text-gray-900">[BRAND NAME]</span>
            <span className="block text-[10px] uppercase font-bold text-brand-600 tracking-widest -mt-1">
              Waste & Recycling
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-gray-600">
          <Link href={ROUTES.dailyCollection} className="hover:text-brand-600 transition-colors">
            Daily Collection
          </Link>
          <Link href={ROUTES.onDemand} className="hover:text-brand-600 transition-colors">
            On-Demand Pickup
          </Link>
          <Link href={ROUTES.recycling} className="hover:text-brand-600 transition-colors">
            Recycling
          </Link>
          <Link href={ROUTES.pricing} className="hover:text-brand-600 transition-colors">
            Pricing
          </Link>
          <Link href={ROUTES.business} className="hover:text-brand-600 transition-colors">
            For Business
          </Link>
        </nav>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <Link href={ROUTES.login}>
            <Button variant="ghost">Log In</Button>
          </Link>
          <Link href={ROUTES.requestPickup}>
            <Button variant="primary">Request Pickup</Button>
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-xl text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200 px-4 pt-2 pb-6 space-y-3 animate-fade-in">
          <Link
            href={ROUTES.dailyCollection}
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-base font-semibold text-gray-700 hover:bg-brand-50 hover:text-brand-600 rounded-xl"
          >
            Daily Collection
          </Link>
          <Link
            href={ROUTES.onDemand}
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-base font-semibold text-gray-700 hover:bg-brand-50 hover:text-brand-600 rounded-xl"
          >
            On-Demand Pickup
          </Link>
          <Link
            href={ROUTES.recycling}
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-base font-semibold text-gray-700 hover:bg-brand-50 hover:text-brand-600 rounded-xl"
          >
            Recycling
          </Link>
          <Link
            href={ROUTES.pricing}
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-base font-semibold text-gray-700 hover:bg-brand-50 hover:text-brand-600 rounded-xl"
          >
            Pricing
          </Link>
          <Link
            href={ROUTES.business}
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-base font-semibold text-gray-700 hover:bg-brand-50 hover:text-brand-600 rounded-xl"
          >
            For Business
          </Link>
          <div className="pt-4 border-t border-gray-100 flex flex-col gap-2">
            <Link href={ROUTES.login} onClick={() => setMobileMenuOpen(false)}>
              <Button variant="secondary" className="w-full">
                Log In
              </Button>
            </Link>
            <Link href={ROUTES.requestPickup} onClick={() => setMobileMenuOpen(false)}>
              <Button variant="primary" className="w-full">
                Request Pickup
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
