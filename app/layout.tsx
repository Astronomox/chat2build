import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { Joan, Montserrat } from 'next/font/google'
import './globals.css'
import { SourceTracker } from './components/SourceTracker'
import { Analytics } from '@vercel/analytics/next'

const joan = Joan({ subsets: ['latin'], weight: '400', variable: '--font-joan' })
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat' })

const siteUrl = 'https://chat2build.pro'
const siteName = 'Chat2Build'
const title = 'Chat2Build — Build Your First Mobile App with AI (4-Week Bootcamp)'
const description =
  'A 4-week hands-on bootcamp for beginners: design, build with Flutter, test, and publish real Android & iOS mobile apps to Google Play Store and Apple App Store using AI — zero coding experience required. Commences December 07, 2026.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s | ${siteName}`,
  },
  description,
  applicationName: siteName,
  keywords: [
    'AI mobile app development bootcamp',
    'build mobile app with AI',
    'Flutter AI bootcamp',
    'publish app on Google Play Store',
    'publish app on Apple App Store',
    'vibe coding bootcamp',
    'learn Flutter and Firebase with AI',
    'mobile app development for beginners',
    'no-code to code mobile apps',
    'AI-assisted mobile app development',
    'Chat2Build bootcamp',
  ],
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  publisher: siteName,
  category: 'education',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName,
    title,
    description,
    locale: 'en_US',
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: 'Chat2Build — Build Your First Mobile App with AI (4-Week Bootcamp)',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/opengraph-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/icon.png', sizes: '256x256', type: 'image/png' },
      { url: '/logo.jpg', type: 'image/jpeg' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#080981',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: siteName,
      url: siteUrl,
      logo: `${siteUrl}/logo.jpg`,
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: siteName,
      description,
      publisher: { '@id': `${siteUrl}/#organization` },
      inLanguage: 'en',
    },
    {
      '@type': 'Course',
      '@id': `${siteUrl}/#course`,
      name: 'Chat2Build: 4-Week AI Mobile App Development Bootcamp',
      description:
        'A 4-week intensive bootcamp teaching non-programmers how to design, build with Flutter, debug, and publish real Android & iOS mobile applications using AI agents, Stitch, and Firebase.',
      url: siteUrl,
      provider: { '@id': `${siteUrl}/#organization` },
      educationalLevel: 'Beginner',
      inLanguage: 'en',
      teaches: [
        'Mobile app ideation, user flows, and MVP scoping with AI',
        'High-fidelity mobile UI/UX design with Stitch',
        'Cross-platform Android & iOS app development with Flutter',
        'Firebase authentication, database, and backend integration',
        'Debugging AI-generated code and testing on real mobile devices',
        'Publishing live on Google Play Store and Apple App Store submission guide',
      ],
      timeRequired: 'P4W',
      offers: {
        '@type': 'Offer',
        price: '20.00',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: `${siteUrl}/registration`,
      },
    },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${joan.variable} ${montserrat.variable}`}>
      <head>
        {/* Meta Pixel Code */}
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '909577362243988');
              fbq('track', 'PageView');
            `,
          }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=909577362243988&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
      </head>
      <body>
        <SourceTracker />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
