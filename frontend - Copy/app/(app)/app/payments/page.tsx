'use client'
import React, { useEffect, useState } from 'react'
import { paymentService } from '@/services'
import { Card, Badge } from '@/components/ui'
import { formatCurrency, formatDateTime } from '@/lib/utils'
import type { Payment } from '@/types'
import { CreditCard, CheckCircle2 } from 'lucide-react'

export default function PaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([])

  useEffect(() => {
    paymentService.getPayments('cust-1').then(setPayments)
  }, [])

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900">Payments & Receipts</h1>
        <p className="text-sm text-gray-500">View transaction history and download invoices.</p>
      </div>

      <div className="space-y-3">
        {payments.map(pay => (
          <Card key={pay.id} className="p-5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold">
                <CreditCard className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-gray-900">{pay.description}</div>
                <div className="text-xs text-gray-500">
                  {formatDateTime(pay.createdAt)} · {pay.method} · {pay.transactionId}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-base font-extrabold text-gray-900">{formatCurrency(pay.amount)}</div>
              <Badge variant="success" size="sm">SUCCESS</Badge>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
