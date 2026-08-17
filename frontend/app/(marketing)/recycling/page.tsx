import React from 'react'
import Link from 'next/link'
import { ROUTES, RECYCLING_MATERIALS } from '@/config/constants'
import { Button, Card, Badge } from '@/components/ui'

export default function RecyclingPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <Badge variant="brand">Recycling Marketplace</Badge>
        <h1 className="text-4xl font-extrabold text-gray-900">Give Your Recyclables A Second Life</h1>
        <p className="text-gray-600 text-lg">We collect paper, plastic, metal, and e-waste from your doorstep and pay indicative market rates.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {RECYCLING_MATERIALS.map(mat => (
          <Card key={mat.id} className="text-center p-5 space-y-2">
            <span className="text-4xl block">{mat.icon}</span>
            <h4 className="font-bold text-gray-900">{mat.name}</h4>
            <div className="text-xs text-gray-500">Indicative Rate</div>
            <div className="text-lg font-extrabold text-brand-600">₹{mat.price} /{mat.unit}</div>
          </Card>
        ))}
      </div>
    </div>
  )
}
