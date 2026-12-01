import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Afacad_Flux } from 'next/font/google'
import { FirebaseAnalytics } from '@/components/firebase-analytics'
import './globals.css'

const afacadFlux = Afacad_Flux({
  subsets: ['latin'],
  variable: '--font-afacad-flux',
})

export const metadata: Metadata = {
  title: 'Alex Goodhart – Composition Gallery',
  description: 'A place to browse my compositions.',
  generator: 'v0.app',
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
  colorScheme: 'light',
  themeColor: '#d1d1cf',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={afacadFlux.variable}>
      <body>
        {children}
        {process.env.NEXT_PUBLIC_FIREBASE_HOSTING === '1'
          ? <FirebaseAnalytics />
          : process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
