import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'

import './globals.css'

const _inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const _playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

export const metadata: Metadata = {
  title: 'Divya Physiotherapy & LASER Therapy Center | Meerut',
  description:
    'Leading physiotherapy and laser therapy center in Meerut with 11+ years of experience. Specializing in PIVD treatment, knee care, hand therapy, and comprehensive physiotherapy services. 4.8 star rated with 389+ reviews.',
  keywords: [
    'physiotherapy',
    'laser therapy',
    'PIVD treatment',
    'knee care',
    'hand therapy',
    'physiotherapy Meerut',
    'Divya Physiotherapy',
  ],
  openGraph: {
    title: 'Divya Physiotherapy & LASER Therapy Center',
    description:
      'Comprehensive physiotherapy and laser therapy services in Meerut. 11+ years of trusted healthcare excellence.',
    type: 'website',
  },
}

export const viewport = {
  themeColor: '#1a9988',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${_inter.variable} ${_playfair.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
