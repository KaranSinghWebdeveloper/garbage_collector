import React from 'react'
import Link from 'next/link'
import { ROUTES } from '@/config/constants'
import { Button, Card, Badge } from '@/components/ui'
import { ShieldCheck, Heart, Users, Target, Globe, ArrowRight } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <Badge variant="brand">Our Mission</Badge>
        <h1 className="text-4xl font-extrabold text-gray-900">Modernizing Household Waste Management</h1>
        <p className="text-lg text-gray-600">
          [BRAND NAME] was created with a simple vision: to make waste collection as easy, transparent, and reliable as ordering modern consumer tech services.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="text-center p-8 space-y-4">
          <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mx-auto">
            <Target className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Our Vision</h3>
          <p className="text-sm text-gray-500">Transforming municipal waste handling into a dignifying, high-tech consumer service.</p>
        </Card>
        <Card className="text-center p-8 space-y-4">
          <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mx-auto">
            <Heart className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Collector Welfare</h3>
          <p className="text-sm text-gray-500">Treating collectors as respected service professionals with fair wages and full safety gear.</p>
        </Card>
        <Card className="text-center p-8 space-y-4">
          <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mx-auto">
            <Globe className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Global Ambition</h3>
          <p className="text-sm text-gray-500">Starting in India and expanding globally with a broad eco-friendly home care ecosystem.</p>
        </Card>
      </div>
    </div>
  )
}
