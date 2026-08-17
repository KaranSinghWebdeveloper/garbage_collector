import React from 'react'
import Link from 'next/link'
import { ROUTES } from '@/config/constants'
import { Button, Card, Badge } from '@/components/ui'
import { Building2, ShieldCheck, FileText } from 'lucide-react'

export default function BusinessPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <Badge variant="brand">For Enterprises & Societies</Badge>
        <h1 className="text-4xl font-extrabold text-gray-900">Commercial & Society Waste Solutions</h1>
        <p className="text-gray-600 text-lg">Customized bulk waste collection, compliance reporting, and society-wide subscriptions.</p>
        <div className="pt-4">
          <Link href={ROUTES.contact}>
            <Button size="xl">Contact Commercial Sales</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
