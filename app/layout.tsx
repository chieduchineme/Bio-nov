import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { ReactQueryProvider } from '@/lib/react-query/provider'
import { AuthProvider } from '@/lib/auth/authProvider'
import { Toaster } from '@/components/ui/toaster'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'BioProcess Platform - Hybrid Modeling & Bioprocess Management',
  description: 'Advanced biotechnology platform for hybrid modeling, bioprocess optimization, and upstream/downstream analytics',
  generator: 'novasign.app',
  keywords: ['biotechnology', 'hybrid modeling', 'bioprocess', 'CHO', 'chromatography', 'TFF', 'upstream', 'downstream'],
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans antialiased`}>
        <ReactQueryProvider>
          <AuthProvider>
            {children}
            <Toaster />
          </AuthProvider>
        </ReactQueryProvider>
        <Analytics />
      </body>
    </html>
  )
}
