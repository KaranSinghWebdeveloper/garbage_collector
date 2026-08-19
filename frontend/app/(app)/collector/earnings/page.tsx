'use client'
import React, { useEffect, useState } from 'react'
import { collectorService, CollectorEarningsData } from '@/services'
import { Card, Badge, Button } from '@/components/ui'
import { formatCurrency } from '@/lib/utils'
import { Download, RefreshCw, CheckCircle2, DollarSign, Calendar, TrendingUp } from 'lucide-react'

export default function CollectorEarningsPage() {
  const [earnings, setEarnings] = useState<CollectorEarningsData | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)

  const loadEarnings = async () => {
    setIsLoading(true)
    try {
      const data = await collectorService.getEarnings()
      setEarnings(data)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadEarnings()
  }, [])

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12 font-sans text-gray-900">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Earnings & Payouts</h1>
          <p className="text-sm text-gray-500">Track daily doorstep earnings, weekly payouts, and verified commissions from database.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={loadEarnings} isLoading={isLoading} leftIcon={<RefreshCw className="w-4 h-4" />}>
            Refresh
          </Button>
          <Button variant="outline" size="sm" leftIcon={<Download className="w-4 h-4" />}>
            Statement PDF
          </Button>
        </div>
      </div>

      {/* 3 Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Today */}
        <Card className="p-6 bg-brand-600 text-white space-y-2 shadow-xl shadow-brand-500/10 rounded-3xl border-0">
          <div className="flex items-center justify-between">
            <div className="text-xs uppercase tracking-wider font-extrabold text-brand-100">Today's Earnings</div>
            <TrendingUp className="w-5 h-5 text-brand-200" />
          </div>
          <div className="text-4xl font-black">
            {isLoading ? '...' : formatCurrency(earnings?.todayEarnings || 0)}
          </div>
          <div className="text-xs text-brand-100 font-bold pt-2 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-brand-200" />
            <span>{earnings?.todayCompleted || 0} Completed · {earnings?.todayPending || 0} Active/Pending</span>
          </div>
        </Card>

        {/* This Week */}
        <Card className="p-6 space-y-2 bg-white border border-gray-200 rounded-3xl shadow-xs">
          <div className="flex items-center justify-between">
            <div className="text-xs uppercase tracking-wider font-extrabold text-gray-400">This Week</div>
            <Calendar className="w-5 h-5 text-gray-400" />
          </div>
          <div className="text-4xl font-black text-gray-900">
            {isLoading ? '...' : formatCurrency(earnings?.weekEarnings || 0)}
          </div>
          <div className="text-xs text-gray-500 font-semibold pt-2">
            {earnings?.weekCompleted || 0} Pickups Completed this week
          </div>
        </Card>

        {/* This Month */}
        <Card className="p-6 space-y-2 bg-white border border-gray-200 rounded-3xl shadow-xs">
          <div className="flex items-center justify-between">
            <div className="text-xs uppercase tracking-wider font-extrabold text-gray-400">This Month</div>
            <DollarSign className="w-5 h-5 text-gray-400" />
          </div>
          <div className="text-4xl font-black text-gray-900">
            {isLoading ? '...' : formatCurrency(earnings?.monthEarnings || 0)}
          </div>
          <div className="text-xs text-gray-500 font-semibold pt-2">
            {earnings?.monthCompleted || 0} Pickups Completed this month
          </div>
        </Card>
      </div>

      {/* Recent Completed Pickup Transactions Table */}
      <Card className="p-6 bg-white border border-gray-200 rounded-3xl space-y-4 shadow-xs">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-extrabold text-gray-900">Recent Completed Payout Transactions</h2>
          <Badge variant="success" className="text-[10px] uppercase font-extrabold">
            Verified DB Ledger
          </Badge>
        </div>

        {isLoading ? (
          <div className="p-8 text-center text-gray-400 text-sm">
            Fetching completed doorstep transactions from database...
          </div>
        ) : !earnings?.recentTransactions || earnings.recentTransactions.length === 0 ? (
          <div className="p-8 text-center text-gray-400 space-y-2">
            <div className="text-sm font-bold text-gray-700">No Completed Pickup Earnings Yet</div>
            <p className="text-xs text-gray-500">Pickups you complete with customer OTP verification will appear here automatically.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase border-b border-gray-100 font-bold">
                <tr>
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Address</th>
                  <th className="py-3 px-4">Waste Type</th>
                  <th className="py-3 px-4">Completed Date</th>
                  <th className="py-3 px-4 text-right">Amount Earned</th>
                  <th className="py-3 px-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {earnings.recentTransactions.map(tx => (
                  <tr key={tx.id} className="hover:bg-gray-50/60 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-gray-900">
                      {tx.customerName}
                      {tx.customerPhone && <div className="text-xs font-normal text-gray-500">{tx.customerPhone}</div>}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-gray-600 max-w-xs truncate">{tx.address || 'Doorstep Address'}</td>
                    <td className="py-3.5 px-4 text-xs font-semibold text-gray-700">{tx.wasteType}</td>
                    <td className="py-3.5 px-4 text-xs text-gray-500">{tx.completedAt}</td>
                    <td className="py-3.5 px-4 text-right font-extrabold text-brand-700">{formatCurrency(tx.amount)}</td>
                    <td className="py-3.5 px-4 text-right">
                      <Badge variant="success" className="text-[10px]">
                        PAID
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  )
}

