import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Dani Studio — Estética & Bienestar | Cabuyal, Candelaria, Valle',
  description:
    'Dani Studio: estudio de estética en Cabuyal, Candelaria, Valle. Faciales, pestañas, cejas y tratamientos corporales. Reserva tu cita por WhatsApp.',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#FAF8F5',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${playfair.variable} ${jakarta.variable} bg-background`}>
      <head>
        <link rel="preload" as="image" href="/images/hero-poster.webp" fetchPriority="high" />
        <link rel="preload" as="video" href="/videos/hero.mp4" />
      </head>
      <body className="font-sans antialiased">
        <div
          aria-hidden="true"
          className="animate-aurora pointer-events-none fixed inset-0 -z-10 h-[200%] w-[200%] bg-[radial-gradient(circle_at_30%_20%,color-mix(in_oklch,var(--accent)_22%,transparent),transparent_45%),radial-gradient(circle_at_70%_65%,color-mix(in_oklch,var(--gold-soft)_20%,transparent),transparent_45%)]"
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
