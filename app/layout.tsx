import type { Metadata } from 'next'
import { Sora, DM_Sans } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FloatingActions from '@/components/FloatingActions'

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  weight: ['300', '400', '600', '700', '800'],
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm',
  weight: ['300', '400', '500', '600'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Doeman Group Inc — Digital. Growth. Impact.',
    template: '%s — Doeman Group Inc',
  },
  description:
    'Doeman Group Incorporated is a multi-entity holding company driving digital growth and business transformation for ambitious businesses worldwide.',
  keywords: [
    'Doeman Group',
    'Doeman Group Inc',
    'Doeman Digital Solutions',
    'Doeman Media',
    'Doeman Consult',
    'digital agency Ghana',
    'web design Ghana',
    'digital marketing Ghana',
    'SEO agency Accra',
    'PPC agency Accra',
    'business consulting Ghana',
    'SMB digital growth',
    'multi-entity holding company',
    'group companies in ghana',
    'group of companies ghana',
  ],
  metadataBase: new URL('https://doemangroup.com'),
  alternates: {
    canonical: 'https://doemangroup.com',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.ico' },
    ],
  },
  openGraph: {
    title: 'Doeman Group Inc — Digital. Growth. Impact.',
    description: 'A multi-entity holding company driving digital growth and business transformation for ambitious businesses worldwide.',
    url: 'https://doemangroup.com',
    siteName: 'Doeman Group Inc',
    type: 'website',
    locale: 'en_GH',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Doeman Group Inc — Digital. Growth. Impact.',
    description: 'A multi-entity holding company driving digital growth and business transformation for ambitious businesses worldwide.',
    site: '@doemangroup',
    creator: '@doemangroup',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${sora.variable} ${dmSans.variable}`}>
      <body className="antialiased">
        {/* Google Analytics */}
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-DFCHFKRWNE" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-DFCHFKRWNE');
        `}</Script>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  )
}
