import type { Metadata, Viewport } from 'next'
import { Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700', '800']
});

export const metadata: Metadata = {
  title: 'Kyy · Trader & Creative Developer',
  description: 'Ahmad Mudzaky Alfarizy - Pelajar SMK dengan minat besar di trading, coding, dan editing. Aktif mempelajari financial market & pengembangan skill digital.',
  generator: 'v0.app',
  keywords: ['trader', 'developer', 'portfolio', 'forex', 'XAUUSD', 'web developer'],
  authors: [{ name: 'Ahmad Mudzaky Alfarizy' }],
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

export const viewport: Viewport = {
  themeColor: '#2b3dda',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className={`${playfair.variable} bg-background scroll-smooth`}>
      <body className="font-serif antialiased font-medium">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
