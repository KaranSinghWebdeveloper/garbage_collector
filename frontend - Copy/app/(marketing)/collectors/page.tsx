import React from 'react'
import Link from 'next/link'
import { ROUTES } from '@/config/constants'
import { Button, Card, Badge } from '@/components/ui'

export default function CollectorsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <Badge variant="brand">Partner With Us</Badge>
        <h1 className="text-4xl font-extrabold text-gray-900">Become A Certified Waste Collector</h1>
        <p className="text-gray-600 text-lg">Earn competitive daily pay, working hours of your choice, and official uniform and gear.</p>
        <div className="pt-4">
          <Link href={ROUTES.register}>
            <Button size="xl">Apply As Collector</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
