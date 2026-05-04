import type { Metadata } from 'next'
import { Cinzel, DM_Sans } from 'next/font/google'
import './globals.css'
import { siteSettings } from '@/config/siteSettings'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import MobileStickyBar from '@/components/layout/MobileStickyBar'
import AnalyticsPlaceholder from '@/components/layout/AnalyticsPlaceholder'

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cinzel',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: siteSettings.seo.title,
  description: siteSettings.seo.description,
  metadataBase: new URL(siteSettings.seo.url),
  keywords: [
    'mobile detailing Greenville SC',
    'car detailing Greenville SC',
    'mobile car wash Greenville SC',
    'ceramic coating Greenville SC',
    'interior detailing Greenville SC',
    'boat detailing Greenville SC',
    'RV detailing Greenville SC',
    'luxury car detailing Greenville SC',
    'mobile detailing Greer SC',
    'mobile detailing Simpsonville SC',
    'mobile detailing Mauldin SC',
    'auto detailing Upstate SC',
    'HAVEN Detailing',
  ],
  openGraph: {
    title: siteSettings.seo.title,
    description: siteSettings.seo.description,
    url: siteSettings.seo.url,
    siteName: siteSettings.businessName,
    images: [{ url: siteSettings.seo.ogImage, width: 1200, height: 630 }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteSettings.seo.title,
    description: siteSettings.seo.description,
    images: [siteSettings.seo.ogImage],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: siteSettings.seo.url },
}

// ── Local Business Schema ──────────────────────────────────
const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'AutoDetailing',
  name: 'HAVEN Detailing',
  description: siteSettings.seo.description,
  url: siteSettings.seo.url,
  telephone: siteSettings.phone,
  email: siteSettings.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Greenville',
    addressRegion: 'SC',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 34.8526,
    longitude: -82.3940,
  },
  areaServed: siteSettings.serviceAreas.map((area) => ({
    '@type': 'City',
    name: area,
    addressRegion: 'SC',
  })),
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '08:00',
      closes: '18:00',
    },
  ],
  priceRange: '$$$',
  image: siteSettings.seo.ogImage,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cinzel.variable} ${dmSans.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        {/* Local Business Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        {/*
          ── Analytics Placeholders ──
          Replace the comment blocks below with your real tracking scripts.
          ─────────────────────────────────────────────────────────────────

          Google Analytics 4:
          Replace GA_MEASUREMENT_ID with your real ID.
          ────────────────────────────────────────────
          <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
          <script>
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'GA_MEASUREMENT_ID');
          </script>

          Meta Pixel:
          Replace PIXEL_ID with your real Meta Pixel ID.
          ───────────────────────────────────────────────
          <script>
            !function(f,b,e,v,n,t,s)...
          </script>

          Google Ads Conversion Tracking:
          Add conversion snippet after your Google Ads account is connected.
        */}
      </head>
      <body className="bg-haven-black text-haven-white antialiased">
        <AnalyticsPlaceholder />
        <Header />
        <main>{children}</main>
        <Footer />
        <MobileStickyBar />
      </body>
    </html>
  )
}
