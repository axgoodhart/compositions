import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Afacad_Flux } from 'next/font/google'
import { FirebaseAnalytics } from '@/components/firebase-analytics'
import { galleryTitle, siteOrigin } from '@/lib/composition-links'
import './globals.css'

const afacadFlux = Afacad_Flux({
  subsets: ['latin'],
  variable: '--font-afacad-flux',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: galleryTitle,
  alternates: { canonical: '/' },
  description: 'A place to browse my compositions.',
  generator: 'v0.app',
  icons: { apple: '/monogram-touch.png' },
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
