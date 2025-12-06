
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/providers'
import { Toaster } from '@/components/ui/toaster'

const inter = Inter({ subsets: ['latin'] })

export const dynamic = 'force-dynamic'

const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: 'Stryn - AI Automation Agency | Transform Your Nigerian Business',
  description: 'Luxury AI automation solutions for Nigerian businesses. Automate lead generation, customer service, and sales processes. Be proactive, not reactive.',
  keywords: 'AI automation, Nigerian business, lead generation, customer service, sales automation, Stryn',
  authors: [{ name: 'Stryn AI Automation Agency' }],
  creator: 'Stryn',
  publisher: 'Stryn',
  openGraph: {
    title: 'Stryn - AI Automation Agency',
    description: 'Transform your Nigerian business with luxury AI automation solutions. Automate lead generation, customer service, and sales processes.',
    url: baseUrl,
    siteName: 'Stryn',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Stryn AI Automation Agency',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Stryn - AI Automation Agency',
    description: 'Transform your Nigerian business with luxury AI automation solutions.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <Providers>
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  )
}
