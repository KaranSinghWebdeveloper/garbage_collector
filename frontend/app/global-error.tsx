'use client'
import React from 'react'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-6 font-sans">
        <div className="max-w-md w-full bg-slate-800 p-8 rounded-2xl border border-slate-700 text-center space-y-6 shadow-2xl">
          <div className="w-16 h-16 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center text-3xl mx-auto font-bold">
            🚨
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-extrabold">Application Error</h1>
            <p className="text-xs text-slate-400">
              {error?.message || 'A critical error occurred.'}
            </p>
          </div>
          <button
            onClick={() => reset()}
            className="px-6 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold text-sm transition-colors"
          >
            Reload Application
          </button>
        </div>
      </body>
    </html>
  )
}
