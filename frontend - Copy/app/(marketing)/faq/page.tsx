import React from 'react'
import { Card, Badge } from '@/components/ui'

export default function FAQPage() {
  const faqs = [
    { q: 'How does daily collection work?', a: 'Once subscribed, a dedicated collector visits your address every day during your selected time slot.' },
    { q: 'Can I pause my subscription when on vacation?', a: 'Yes! You can pause and resume your subscription anytime from your customer app dashboard in 1 tap.' },
    { q: 'How is recyclable scrap priced?', a: 'We show indicative prices on our app. The collector weighs scrap at your doorstep using a digital scale and pays you based on verified weight.' },
    { q: 'What happens if a pickup is missed?', a: 'You can report a missed pickup directly in the app. An immediate re-attempt is triggered or a credit is applied to your next billing.' },
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="text-center space-y-4">
        <Badge variant="brand">Got Questions?</Badge>
        <h1 className="text-4xl font-extrabold text-gray-900">Frequently Asked Questions</h1>
      </div>
      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <Card key={idx} className="p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-2">{faq.q}</h3>
            <p className="text-sm text-gray-600">{faq.a}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}
