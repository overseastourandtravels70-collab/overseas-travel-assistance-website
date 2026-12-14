import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Outfit, Cinzel } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-outfit',
  display: 'swap',
});

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-cinzel',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#070B14',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://overseastravelsassistance.com'),
  alternates: {
    canonical: '/',
  },
  title: 'Overseas Travel Assistance Nepal | Himalayan Treks & Kailash Yatra',
  description:
    'Explore Nepal & Tibet with clinical confidence. Book Kailash Mansarovar Yatra, Everest Base Camp, Muktinath packages with 24/7 medical support & pure Jain food.',
  keywords: [
    'Nepal trekking',
    'Kailash Mansarovar Yatra 2027-28',
    'Everest Base Camp trek',
    'Muktinath tour package',
    'Annapurna circuit',
    'Pashupatinath tour',
    'Jain food Nepal',
    'Overseas Travel Assistance',
  ],
  authors: [{ name: 'Overseas Travel Assistance' }],
  openGraph: {
    type: 'website',
    siteName: 'Overseas Travel Assistance Nepal',
    title: 'Overseas Travel Assistance Nepal | Himalayan Treks & Kailash Yatra',
    description:
      'Explore Nepal & Tibet with clinical confidence. Book Kailash Mansarovar Yatra, Everest Base Camp, Muktinath packages with 24/7 medical support & pure Jain food.',
    images: [
      {
        url: '/images/hero-everest.jpg',
        width: 1200,
        height: 630,
        alt: 'Himalayan Mountain Expeditions - Overseas Travel Assistance Nepal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Overseas Travel Assistance Nepal | Himalayan Treks & Kailash Yatra',
    description:
      'Explore Nepal & Tibet with clinical confidence. Book Kailash Mansarovar Yatra, Everest Base Camp, Muktinath packages with 24/7 medical support.',
    images: ['/images/hero-everest.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: [
      'GvpJhVKnArrWbDNoXMo2ut0PXdsgaOo6Mfg4pasuHUg',
      'Pwnre1I6qypa952S5dVJ_paSfJRdzqCLtmkqzsaTSAI',
    ],
  },
};

const travelAgencyJsonLd = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'LocalBusiness', 'TravelAgency'],
  '@id': 'https://overseastravelsassistance.com/#organization',
  name: 'Overseas Travel Assistance Nepal',
  legalName: 'Overseas Travel Assistance',
  url: 'https://overseastravelsassistance.com/',
  foundingDate: '2012-01-01',
  taxID: '10ICYPM6628G1Z4',
  identifier: '10ICYPM6628G1Z4',
  telephone: ['+919157655752', '+9779812117278'],
  email: 'overseastourandtravels70@gmail.com',
  priceRange: '$$',
  currenciesAccepted: 'INR, USD, NPR, EUR, GBP, AUD',
  sameAs: ['https://wa.me/9157655752', 'https://wa.me/9779812117278'],
  address: [
    {
      '@type': 'PostalAddress',
      streetAddress: 'Ground Floor, Bldg No. 00, Shrikhandi Bhitta, Bhithamore',
      addressLocality: 'Sitamarhi',
      addressRegion: 'Bihar',
      postalCode: '843331',
      addressCountry: 'IN',
    },
    {
      '@type': 'PostalAddress',
      streetAddress: 'Thamel Operations Hub',
      addressLocality: 'Kathmandu',
      addressRegion: 'Bagmati',
      postalCode: '44600',
      addressCountry: 'NP',
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${outfit.variable} ${cinzel.variable}`}
    >
      <body className="bg-white text-slate-900 antialiased selection:bg-rose-600 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(travelAgencyJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
