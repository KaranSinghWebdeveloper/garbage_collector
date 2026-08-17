'use client'
import React from 'react'
import { allMockCustomers } from '@/mock'
import { Card, Badge, Button } from '@/components/ui'

export default function AdminCustomersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Customer Directory</h1>
          <p className="text-sm text-slate-400">View registered household accounts and active subscriptions.</p>
        </div>
      </div>

      <Card className="bg-slate-800 border-slate-700 p-0 overflow-hidden text-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-950 text-slate-400 text-xs uppercase border-b border-slate-700">
            <tr>
              <th className="p-4">Customer</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Subscription</th>
              <th className="p-4">Joined</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {allMockCustomers.map(cust => (
              <tr key={cust.id} className="hover:bg-slate-700/50">
                <td className="p-4 font-bold text-white">{cust.name}</td>
                <td className="p-4 text-slate-300">{cust.phone}</td>
                <td className="p-4">
                  <Badge variant={cust.activeSubscriptionId ? 'success' : 'neutral'}>
                    {cust.activeSubscriptionId ? 'Active Plan' : 'Pay As You Go'}
                  </Badge>
                </td>
                <td className="p-4 text-slate-400 text-xs">{cust.createdAt.slice(0, 10)}</td>
                <td className="p-4 text-right">
                  <Button variant="ghost" size="sm" className="text-slate-300 hover:text-white">
                    View Details
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}
