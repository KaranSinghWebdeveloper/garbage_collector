'use client'
import React from 'react'
import { Card, Button } from '@/components/ui'
import { Download, BarChart3, FileSpreadsheet } from 'lucide-react'

export default function AdminReportsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Analytics & Export Reports</h1>
          <p className="text-sm text-slate-400">Download CSV/PDF reports for municipal compliance and financial auditing.</p>
        </div>
        <Button variant="primary" leftIcon={<Download className="w-4 h-4" />}>
          Export Full Report
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: 'Monthly Recycling Audit', desc: 'Total tonnage collected, segregated, and delivered to certified partners.' },
          { title: 'Collector Payout Statement', desc: 'Weekly earnings, bonuses, and door-to-door trip logs per collector.' },
          { title: 'Customer Retention & Churn', desc: 'Subscription renewals, pauses, cancellations, and net MRR growth.' },
        ].map((rep, idx) => (
          <Card key={idx} className="bg-slate-800 border-slate-700 p-6 space-y-4 text-white">
            <div className="w-10 h-10 rounded-xl bg-brand-500/20 text-brand-400 flex items-center justify-center font-bold">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold">{rep.title}</h3>
            <p className="text-xs text-slate-400">{rep.desc}</p>
            <Button variant="outline" size="sm" className="w-full border-slate-600 text-slate-200">
              Download CSV
            </Button>
          </Card>
        ))}
      </div>
    </div>
  )
}
