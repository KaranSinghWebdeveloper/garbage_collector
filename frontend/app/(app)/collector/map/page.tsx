'use client'
import React from 'react'
import { Card, Button, Badge } from '@/components/ui'
import { MapPin, Navigation, Phone } from 'lucide-react'

export default function CollectorMapPage() {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900">Route Map & GPS</h1>
        <p className="text-sm text-gray-500">Optimal route navigation for today's 6 pickups.</p>
      </div>

      <Card className="p-0 overflow-hidden relative h-[500px] bg-slate-200 flex flex-col justify-between p-6">
        <div className="absolute inset-0 bg-mesh opacity-70" />
        <div className="relative z-10 flex items-center justify-between">
          <Badge variant="brand" className="bg-white shadow">
            🧭 GPS Route Active: 4 Stops Remaining
          </Badge>
        </div>

        <div className="relative z-10 text-center my-auto space-y-2">
          <div className="w-16 h-16 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center shadow-xl mx-auto text-2xl">
            📍
          </div>
          <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-2xl shadow inline-block font-bold text-gray-900 text-sm">
            Stop 1: Priya Sharma (304 Green Valley, 0.8 km)
          </div>
        </div>

        <div className="relative z-10 bg-white p-4 rounded-2xl shadow-xl flex items-center justify-between">
          <div>
            <div className="text-xs text-gray-500">Current Stop</div>
            <div className="text-sm font-bold text-gray-900">304, Green Valley Apartments</div>
          </div>
          <Button size="sm" leftIcon={<Navigation className="w-4 h-4" />}>
            Open In Google Maps
          </Button>
        </div>
      </Card>
    </div>
  )
}
