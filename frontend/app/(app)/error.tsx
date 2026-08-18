'use client'
import React, { useEffect } from 'react'
import Link from 'next/link'
import { ROUTES } from '@/config/constants'
import { Card, Button } from '@/components/ui'

export default function AppGroupErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Portal Segment Error:', error)
  }, [error])

  return (
    <div className="p-8 max-w-xl mx-auto font-sans text-gray-900">
      <Card className="p-8 text-center space-y-6 shadow-lg border border-gray-200 bg-white">
        <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center text-3xl mx-auto font-bold">
          ⚠️
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-extrabold text-gray-900">Portal View Error</h2>
          <p className="text-xs text-gray-500">
            {error?.message || 'Failed to render segment.'}
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 pt-2">
          <Button onClick={() => reset()} size="md" variant="primary">
            Try Again
          </Button>
          <Link href={ROUTES.home}>
            <Button size="md" variant="outline">
              Return Home
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  )
}
