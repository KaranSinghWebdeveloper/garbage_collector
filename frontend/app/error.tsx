'use client'
import React, { useEffect } from 'react'
import Link from 'next/link'
import { ROUTES } from '@/config/constants'
import { Card, Button } from '@/components/ui'

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('App Segment Error:', error)
  }, [error])

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans text-gray-900">
      <Card className="max-w-md w-full p-8 text-center space-y-6 shadow-xl border border-gray-200">
        <div className="w-16 h-16 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-3xl mx-auto font-bold">
          ⚠️
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-extrabold text-gray-900">Something went wrong</h2>
          <p className="text-xs text-gray-500">
            {error?.message || 'An unexpected runtime error occurred while loading this view.'}
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 pt-2">
          <Button onClick={() => reset()} size="md" variant="primary">
            Try Again
          </Button>
          <Link href={ROUTES.home}>
            <Button size="md" variant="outline">
              Go Home
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  )
}
