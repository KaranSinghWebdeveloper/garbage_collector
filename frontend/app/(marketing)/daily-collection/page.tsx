import React from 'react'
import Link from 'next/link'
import { ROUTES, PLANS } from '@/config/constants'
import { Button, Card, Badge } from '@/components/ui'
import { CheckCircle2 } from 'lucide-react'

export default function DailyCollectionPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <Badge variant="brand">Daily Subscription</Badge>
        <h1 className="text-4xl font-extrabold text-gray-900">Never Worry About Daily Garbage Again</h1>
        <p className="text-gray-600 text-lg">
          Subscribe to doorstep daily collection. Reliable morning pickup, 1-tap pause/resume, and monthly progress calendar.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {PLANS.map(plan => (
          <Card key={plan.id} className="p-8 space-y-6 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{plan.description}</p>
              <div className="text-3xl font-extrabold text-gray-900 mt-4">₹{plan.price} <span className="text-sm font-normal text-gray-500">/mo</span></div>
              <ul className="space-y-3 text-sm text-gray-600 border-t border-gray-100 pt-6 mt-6">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-600" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link href={ROUTES.login}>
              <Button className="w-full">Choose Plan</Button>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  )
}
