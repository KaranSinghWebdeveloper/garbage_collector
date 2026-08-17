import React from 'react'
import Link from 'next/link'
import { ROUTES } from '@/config/constants'
import { Button, Card, Badge } from '@/components/ui'

export default function HowItWorksPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <Badge variant="brand">Step-by-Step</Badge>
        <h1 className="text-4xl font-extrabold text-gray-900">How [BRAND NAME] Works</h1>
        <p className="text-gray-600">From request to responsible disposal — simple, clean, and tracked every step of the way.</p>
      </div>

      <div className="space-y-8 max-w-4xl mx-auto">
        {[
          { step: '01', title: 'Pick Your Service', text: 'Select Daily Subscription for regular household waste or On-Demand for bulk/special waste.' },
          { step: '02', title: 'Schedule Date & Slot', text: 'Choose a convenient 2-3 hour window when our collector can access your doorstep.' },
          { step: '03', title: 'Collector Arrives & Collects', text: 'Our trained collector in clean uniform collects your waste safely and efficiently.' },
          { step: '04', title: 'Segregation & Recycling', text: 'Waste is routed to certified recycling partners or municipal processing plants.' },
        ].map((item, idx) => (
          <Card key={idx} className="flex gap-6 p-6 items-center">
            <div className="text-3xl font-extrabold text-brand-600 bg-brand-50 w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0">
              {item.step}
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.text}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
