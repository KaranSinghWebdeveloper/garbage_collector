'use client'
import React, { useEffect, useState } from 'react'
import { paymentService } from '@/services'
import { Card, Badge } from '@/components/ui'
import { formatCurrency } from '@/lib/utils'
import type { Payment } from '@/types'

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([])

  useEffect(() => {
    paymentService.getAllPayments().then(setPayments)
  }, [])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Financial Audit & Transactions</h1>
        <p className="text-sm text-slate-400">All customer payments, collector payouts, and platform revenues.</p>
      </div>

      <Card className="bg-slate-800 border-slate-700 p-0 overflow-hidden text-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-950 text-slate-400 text-xs uppercase border-b border-slate-700">
            <tr>
              <th className="p-4">Transaction ID</th>
              <th className="p-4">Description</th>
              <th className="p-4">Method</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {payments.map(p => (
              <tr key={p.id}>
                <td className="p-4 font-mono text-xs text-brand-400">{p.transactionId}</td>
                <td className="p-4 font-bold">{p.description}</td>
                <td className="p-4 text-slate-300 text-xs">{p.method}</td>
                <td className="p-4 font-extrabold text-white">{formatCurrency(p.amount)}</td>
                <td className="p-4"><Badge variant="success">{p.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}
