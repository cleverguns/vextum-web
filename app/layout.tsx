import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Cormorant_Garamond } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Vextum — Elite Virtual Assistant Agency',
  description:
    'Vextum connects world-class businesses with highly trained Virtual Assistants. Scale smarter, grow faster.',
  keywords: [
    'virtual assistant agency',
    'hire VA',
    'remote assistant',
    'Vextum',
    'VA services',
  ],
  openGraph: {
    title: 'Vextum — Elite Virtual Assistant Agency',
    description: 'Connect with top-tier Virtual Assistants. Scale smarter.',
    siteName: 'Vextum',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vextum — Elite Virtual Assistant Agency',
    description: 'Connect with top-tier Virtual Assistants. Scale smarter.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
