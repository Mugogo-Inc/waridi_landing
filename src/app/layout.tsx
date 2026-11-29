import type { Metadata } from 'next'
import { HAS_FRESHA, FRESHA_VENUE_URL } from '@/lib/booking'
import { services } from '@/lib/menu'
import { faqs } from '@/lib/faq'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.waridiwellnessspa.com'),
  title: 'Waridi Wellness Spa | Luxury Oceanfront Spa at Game Fish Lodge, Nungwi',
  description:
    'Waridi Wellness Spa opens Dec 2026 at Game Fish Lodge, Nungwi, Zanzibar. Beachfront herbal oil massages, free transport and 20% early bird off.',
  keywords:
    'Waridi Wellness Spa, Spa at Game Fish Lodge, Nungwi Spa, Massage Zanzibar, Warm Herbal Oil Massage, Free Transport Nungwi Spa, Zanzibar Wellness',
  openGraph: {
    title: 'Waridi Wellness Spa | Opening December 2026 in Nungwi',
    description:
      'Experience beachside wellness with stunning views, warm herbal massages, and free Nungwi pickup. Claim 20% off today!',
    url: 'https://www.waridiwellnessspa.com',
    siteName: 'Waridi Wellness Spa',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/hero-beach.png',
        width: 1200,
        height: 630,
        alt: 'Waridi Wellness Spa beachfront at Nungwi, Zanzibar',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Waridi Wellness Spa | Nungwi, Zanzibar',
    description: 'Luxury beachfront spa opening December 2026. Claim 20% early bird offer.',
  },
  robots: { index: true, follow: true },
}

const spaOffers = services.flatMap((service) =>
  service.options.map((option) => {
    const offer: {
      '@type': 'Offer'
      itemOffered: { '@type': 'Service'; name: string; description: string }
      priceCurrency: string
      price?: string
    } = {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: option.label.trim() === service.name.trim() ? service.name : `${service.name} (${option.label})`,
        description: service.description,
      },
      priceCurrency: 'USD',
    }
    if (option.price != null) {
      offer.price = String(option.price)
    }
    return offer
  })
)

const faqPageJsonLd = {
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'DaySpa',
      '@id': 'https://www.waridiwellnessspa.com/#spa',
      name: 'Waridi Wellness Spa',
      alternateName: 'Waridi Wellness Spa at Game Fish Lodge',
      url: 'https://www.waridiwellnessspa.com',
      description:
        'Luxury beachside wellness spa at Game Fish Lodge in Nungwi, Zanzibar. Featuring breathtaking ocean views, warm herbal oil massages, and complimentary Nungwi transport.',
      telephone: '+255776583434',
      priceRange: '$$',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'At Game Fish Lodge, Beachfront',
        addressLocality: 'Nungwi',
        addressRegion: 'Zanzibar',
        addressCountry: 'TZ',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: '-5.7265',
        longitude: '39.2998',
      },
      containedInPlace: {
        '@type': 'Place',
        name: 'Game Fish Lodge, Nungwi, Zanzibar, Tanzania',
      },
      parentOrganization: {
        '@type': 'Organization',
        name: 'Mnarani Cinnamon Spa',
        url: 'https://mnaranicinnamonspa.com',
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],
        opens: '09:00',
        closes: '19:00',
      },
      areaServed: { '@type': 'AdministrativeArea', name: 'Nungwi, Zanzibar' },
      knowsAbout: [
        'Warm Herbal Oil Massage',
        'Oceanfront Spa Nungwi',
        'Free Nungwi Transport Spa',
        'Zanzibar Wellness Rituals',
      ],
      sameAs: [
        'https://www.instagram.com/waridi_wellness_spa?utm_source=qr&lqvp=MTJiZWhxc2hxYWdubg==',
        'https://www.tiktok.com/@waridi_wellness_spa?_r=1&_t=ZS-9BoqamZlghz',
        ...(HAS_FRESHA ? [FRESHA_VENUE_URL] : []),
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Waridi Wellness Spa Treatments Menu',
        itemListElement: spaOffers.map((offer, index) => ({
          '@type': 'Offer',
          itemOffered: offer.itemOffered,
          priceCurrency: offer.priceCurrency,
          ...(offer.price != null ? { price: offer.price } : {}),
          position: index + 1,
        })),
      },
      potentialAction: {
        '@type': 'ReserveAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: 'https://www.waridiwellnessspa.com/#prebook',
          inLanguage: 'en-US',
          actionPlatform: [
            'http://schema.org/DesktopWebPlatform',
            'http://schema.org/MobileWebPlatform',
          ],
        },
        result: {
          '@type': 'Reservation',
          name: 'Spa appointment at Waridi Wellness Spa',
        },
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqPageJsonLd.mainEntity,
    },
    {
      '@type': 'HealthAndBeautyBusiness',
      '@id': 'https://mnaranicinnamonspa.com',
      name: 'Mnarani Cinnamon Spa',
      url: 'https://mnaranicinnamonspa.com',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Nungwi',
        addressRegion: 'Zanzibar',
        addressCountry: 'TZ',
      },
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts: Playfair Display + Inter */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        {/* Material Icons */}
        <link
          href="https://fonts.googleapis.com/icon?family=Material+Icons"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
