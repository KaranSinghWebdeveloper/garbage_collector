import React from 'react'
import Link from 'next/link'
import { ROUTES } from '@/config/constants'
import { Leaf } from 'lucide-react'

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 pt-16 pb-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-gray-800">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href={ROUTES.home} className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center text-white">
                <Leaf className="w-5 h-5 fill-current" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">[BRAND NAME]</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              Making household waste collection as simple as ordering anything online. Doorstep pickup, daily service, and responsible recycling for modern living.
            </p>
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span>🇮🇳 Built for India, ready for Global</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Services</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href={ROUTES.dailyCollection} className="hover:text-white transition-colors">
                  Daily Collection
                </Link>
              </li>
              <li>
                <Link href={ROUTES.onDemand} className="hover:text-white transition-colors">
                  On-Demand Pickup
                </Link>
              </li>
              <li>
                <Link href={ROUTES.recycling} className="hover:text-white transition-colors">
                  Recycling
                </Link>
              </li>
              <li>
                <Link href={ROUTES.pricing} className="hover:text-white transition-colors">
                  Pricing Plans
                </Link>
              </li>
              <li>
                <Link href={ROUTES.business} className="hover:text-white transition-colors">
                  Commercial & Business
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href={ROUTES.about} className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href={ROUTES.howItWorks} className="hover:text-white transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href={ROUTES.collectors} className="hover:text-white transition-colors">
                  Become a Collector
                </Link>
              </li>
              <li>
                <Link href={ROUTES.faq} className="hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href={ROUTES.contact} className="hover:text-white transition-colors">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Apps / Portals */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Portals</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href={ROUTES.app} className="hover:text-brand-400 font-semibold text-white transition-colors">
                  Customer App
                </Link>
              </li>
              <li>
                <Link href={ROUTES.collector} className="hover:text-brand-400 font-semibold text-white transition-colors">
                  Collector App
                </Link>
              </li>
              <li>
                <Link href={ROUTES.admin} className="hover:text-brand-400 font-semibold text-white transition-colors">
                  Admin Dashboard
                </Link>
              </li>
              <li>
                <Link href={ROUTES.login} className="hover:text-white transition-colors">
                  Login / Register
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} [BRAND NAME]. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href={ROUTES.privacy} className="hover:text-gray-400">
              Privacy Policy
            </Link>
            <Link href={ROUTES.terms} className="hover:text-gray-400">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
