import type { Metadata } from 'next'
import './globals.css'
import { APP_NAME, APP_TAGLINE, APP_DESCRIPTION } from '@/config/constants'
import { AuthProvider } from '@/context/AuthContext'

export const metadata: Metadata = {
  title: `${APP_NAME} — ${APP_TAGLINE}`,
  description: APP_DESCRIPTION,
  keywords: ['garbage collection', 'waste management', 'recycling', 'doorstep waste pickup', 'daily waste subscription'],
  openGraph: {
    title: `${APP_NAME} — ${APP_TAGLINE}`,
    description: APP_DESCRIPTION,
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full flex flex-col font-sans antialiased text-gray-900 bg-slate-50">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  )
}
