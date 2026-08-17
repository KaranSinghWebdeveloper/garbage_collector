'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { ROUTES } from '@/config/constants'
import { Card, Button, Badge, Avatar } from '@/components/ui'
import { MapPin, Phone, MessageSquare, ShieldCheck, CheckCircle2, Truck, Clock } from 'lucide-react'

export default function TrackingPage() {
  const [statusIdx, setStatusIdx] = useState(2) // 2 = On The Way

  const statuses = [
    { title: 'Request Received', desc: '6:00 AM' },
    { title: 'Collector Assigned', desc: '7:30 AM' },
    { title: 'On The Way', desc: 'ETA: 8:15 AM' },
    { title: 'Arrived at Doorstep', desc: 'Pending' },
    { title: 'Completed', desc: 'Pending' },
  ]

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900">Live Pickup Tracking</h1>
        <p className="text-sm text-gray-500">Pickup ID: PU-44821 · Mixed Household Waste</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Mock Visual Map Placeholder */}
        <div className="lg:col-span-7">
          <Card className="p-0 overflow-hidden relative h-96 bg-slate-200 border-gray-200 flex flex-col justify-between p-6">
            {/* Map styling elements */}
            <div className="absolute inset-0 bg-mesh opacity-70" />
            <div className="relative z-10 flex items-center justify-between">
              <Badge variant="brand" className="bg-white shadow">
                🟢 Live GPS Route
              </Badge>
              <span className="text-xs font-bold text-gray-600 bg-white/80 px-3 py-1 rounded-full backdrop-blur">
                Speed: 18 km/h
              </span>
            </div>

            {/* Visual Simulated Map Elements */}
            <div className="relative z-10 flex items-center justify-center my-auto">
              <div className="relative flex items-center gap-12">
                <div className="text-center space-y-1">
                  <div className="w-12 h-12 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center shadow-lg mx-auto">
                    🚚
                  </div>
                  <span className="text-xs font-bold text-gray-800 bg-white px-2 py-0.5 rounded-full shadow">
                    Collector
                  </span>
                </div>
                <div className="w-32 h-1 bg-brand-500 rounded-full animate-pulse" />
                <div className="text-center space-y-1">
                  <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center shadow-lg mx-auto">
                    🏠
                  </div>
                  <span className="text-xs font-bold text-gray-800 bg-white px-2 py-0.5 rounded-full shadow">
                    Your Address
                  </span>
                </div>
              </div>
            </div>

            <div className="relative z-10 bg-white/90 backdrop-blur p-3 rounded-xl flex items-center justify-between">
              <div className="text-xs">
                <span className="text-gray-500">Destination:</span>{' '}
                <span className="font-bold text-gray-900">304, Green Valley Apartments</span>
              </div>
              <span className="text-xs font-extrabold text-brand-700">Distance: 0.8 km</span>
            </div>
          </Card>
        </div>

        {/* Status Timeline & Collector Info */}
        <div className="lg:col-span-5 space-y-6">
          {/* Collector Profile Card */}
          <Card className="p-5 space-y-4">
            <div className="flex items-center gap-4">
              <Avatar name="Ramesh Kumar" size="lg" />
              <div>
                <h3 className="font-bold text-gray-900 text-base">Ramesh Kumar</h3>
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-brand-600" /> Verified Collector · ⭐ 4.9
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-100">
              <Button variant="secondary" size="sm" leftIcon={<Phone className="w-3.5 h-3.5" />}>
                Call Collector
              </Button>
              <Button variant="secondary" size="sm" leftIcon={<MessageSquare className="w-3.5 h-3.5" />}>
                Chat
              </Button>
            </div>
          </Card>

          {/* Timeline */}
          <Card className="p-6 space-y-4">
            <h4 className="text-sm font-bold text-gray-900">Pickup Progress Timeline</h4>
            <div className="space-y-4 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-200">
              {statuses.map((st, i) => {
                const isDone = i <= statusIdx
                const isCurrent = i === statusIdx
                return (
                  <div key={i} className="flex items-start gap-4 relative z-10">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        isCurrent
                          ? 'bg-brand-600 text-white ring-4 ring-brand-100'
                          : isDone
                          ? 'bg-brand-600 text-white'
                          : 'bg-gray-200 text-gray-400'
                      }`}
                    >
                      {isDone ? '✓' : i + 1}
                    </div>
                    <div>
                      <div className={`text-xs font-bold ${isDone ? 'text-gray-900' : 'text-gray-400'}`}>
                        {st.title}
                      </div>
                      <div className="text-[11px] text-gray-500">{st.desc}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
