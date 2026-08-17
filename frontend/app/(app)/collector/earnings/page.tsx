'use client'
import React from 'react'
import { Card, Badge, Button } from '@/components/ui'
import { DollarSign, TrendingUp, Download } from 'lucide-react'

export default function CollectorEarningsPage() {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Earnings & Payouts</h1>
          <p className="text-sm text-gray-500">Track daily earnings, weekly payouts, and recycling commissions.</p>
        </div>
        <Button variant="outline" size="sm" leftIcon={<Download className="w-4 h-4" />}>
          Statement PDF
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 bg-brand-600 text-white space-y-2 shadow-green">
          <div className="text-xs uppercase tracking-wider font-bold text-brand-100">Today's Earnings</div>
          <div className="text-4xl font-extrabold">₹580.00</div>
          <div className="text-xs text-brand-100 pt-2">2 Completed · 4 Pending</div>
        </Card>

        <Card className="p-6 space-y-2">
          <div className="text-xs uppercase tracking-wider font-bold text-gray-500">This Week</div>
          <div className="text-4xl font-extrabold text-gray-900">₹3,240.00</div>
          <div className="text-xs text-gray-500 pt-2">Next Bank Payout: Monday</div>
        </Card>

        <Card className="p-6 space-y-2">
          <div className="text-xs uppercase tracking-wider font-bold text-gray-500">This Month</div>
          <div className="text-4xl font-extrabold text-gray-900">₹12,480.00</div>
          <div className="text-xs text-gray-500 pt-2">218 Pickups Completed</div>
        </Card>
      </div>
    </div>
  )
}
