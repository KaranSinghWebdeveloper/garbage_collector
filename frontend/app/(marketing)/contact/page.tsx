import React from 'react'
import { Card, Badge, Input, Button } from '@/components/ui'

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="text-center space-y-4">
        <Badge variant="brand">We Are Here To Help</Badge>
        <h1 className="text-4xl font-extrabold text-gray-900">Contact [BRAND NAME] Support</h1>
      </div>
      <Card className="p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Full Name" placeholder="Your name" />
          <Input label="Phone Number" placeholder="+91 98765 43210" />
        </div>
        <Input label="Email Address" placeholder="you@example.com" />
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Message</label>
          <textarea className="input min-h-[120px]" placeholder="How can we help you?" />
        </div>
        <Button size="lg" className="w-full">Send Message</Button>
      </Card>
    </div>
  )
}
