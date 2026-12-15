import type { Metadata } from 'next';
// import SpeakeasyPromoBanner from '@/components/SpeakeasyPromoBanner';

export const metadata: Metadata = {
  // A root layout template appends "| 48 Wall Street NYC", so keep this short
  // enough that the combined title survives Google's ~60 character truncation.
  title: 'Corporate Holiday Party Venue NYC',
  description:
    'Corporate holiday party venue in NYC for 50 to 500 guests, plus a speakeasy in the bank vault and private dinners from $500 per person.',
  keywords:
    'holiday speakeasy NYC, private speakeasy event NYC, winter wonderland event space NYC, private dinner Wall Street, intimate private dining NYC, holiday party venue NYC, corporate holiday party Manhattan, company holiday event venue, Christmas party venue NYC, holiday gala venue, end of year party venue NYC, corporate holiday celebration, holiday party space Manhattan, Financial District holiday venue, office holiday party NYC, seasonal event venue, holiday networking event, company Christmas party venue, holiday party with catering NYC, Manhattan holiday venue, holiday party venue rental NYC, corporate christmas party venue Manhattan, holiday party venues near me, company holiday party space NYC, winter party venue NYC, holiday party venue 500 guests NYC, December event venue NYC, festive event space Manhattan',
  openGraph: {
    title: 'Corporate Holiday Party Venue NYC | 48 Wall Street',
    description:
      'Book an exclusive private dinner from $500 per person, plan your holiday party, or host the Hidden Holiday Speakeasy in the 1927 bank vault.',
    url: 'https://www.48wallnyc.com/events/holiday-events',
    siteName: '48 Wall Street NYC',
    images: [
      {
        url: '/gallery/holiday/holiday-01.jpg',
        width: 1200,
        height: 630,
        alt: '48 Wall Street corporate holiday party venue NYC: festive gala in the historic Financial District banking hall',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Holiday Events at 48 Wall Street NYC',
    description:
      'Private dinners from $500 per person, holiday parties, and the Hidden Holiday Speakeasy at the landmark 1927 venue.',
    images: ['/gallery/holiday/holiday-01.jpg'],
  },
  alternates: {
    canonical: 'https://www.48wallnyc.com/events/holiday-events',
  },
  other: {
    'geo.region': 'US-NY',
    'geo.placename': 'New York City',
    'geo.position': '40.707421;-74.009224',
    ICBM: '40.707421, -74.009224',
  },
};

export default function HolidayEventsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            serviceType: 'Holiday Party Venue',
            name: 'Holiday Events at 48 Wall Street',
            description:
              "Premier corporate holiday party and seasonal event venue in Manhattan's Financial District. Features stunning 1927 historic architecture with 30-foot ceilings, grand marble staircase, festive decor options, full-service catering, and professional event planning. Perfect for company holiday celebrations, seasonal galas, end-of-year parties, and corporate networking events for 50-500 guests.",
            provider: {
              '@type': 'EventVenue',
              name: '48 Wall Street',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '48 Wall Street, Lobby 1',
                addressLocality: 'New York',
                addressRegion: 'NY',
                postalCode: '10005',
                addressCountry: 'US',
              },
              telephone: '877.885.0705',
              email: 'info@48WallNYC.com',
              url: 'https://www.48wallnyc.com',
            },
            areaServed: {
              '@type': 'City',
              name: 'New York City',
            },
            audience: {
              '@type': 'BusinessAudience',
              audienceType: 'Corporate',
            },
            offers: {
              '@type': 'Offer',
              availability: 'https://schema.org/InStock',
              priceRange: '$$$',
              itemOffered: {
                '@type': 'Service',
                name: 'Holiday Event Services',
                description:
                  'Complete holiday party services including venue rental, festive decor, catering, entertainment coordination, and event planning',
              },
            },
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: 'Holiday Event Services',
              itemListElement: [
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: 'Corporate Holiday Parties',
                    description:
                      'Company holiday celebrations with festive atmosphere and professional service',
                  },
                },
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: 'Holiday Galas',
                    description:
                      'Elegant seasonal galas with formal dining and entertainment',
                  },
                },
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: 'End-of-Year Celebrations',
                    description:
                      'Year-end company parties and employee appreciation events',
                  },
                },
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: 'Holiday Networking Events',
                    description:
                      'Seasonal networking and business development events',
                  },
                },
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: 'Festive Decor & Theming',
                    description:
                      'Custom holiday decorations and seasonal theming',
                  },
                },
              ],
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://www.48wallnyc.com',
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Holiday Events',
                item: 'https://www.48wallnyc.com/events/holiday-events',
              },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'EventVenue',
            name: '48 Wall Street Holiday Party Venue',
            description:
              'Historic Manhattan venue specializing in corporate holiday parties and seasonal celebrations with elegant atmosphere and festive capabilities',
            address: {
              '@type': 'PostalAddress',
              streetAddress: '48 Wall Street, Lobby 1',
              addressLocality: 'New York',
              addressRegion: 'NY',
              postalCode: '10005',
              addressCountry: 'US',
            },
            geo: {
              '@type': 'GeoCoordinates',
              latitude: 40.707421,
              longitude: -74.009224,
            },
            maximumAttendeeCapacity: 500,
            amenityFeature: [
              {
                '@type': 'LocationFeatureSpecification',
                name: 'Grand Mezzanine',
                value:
                  '30-foot ceilings with chandeliers perfect for festive holiday atmosphere',
              },
              {
                '@type': 'LocationFeatureSpecification',
                name: 'Festive Decor Options',
                value: 'Customizable holiday decorations and seasonal theming',
              },
              {
                '@type': 'LocationFeatureSpecification',
                name: 'Full-Service Catering',
                value: 'Holiday menus, cocktail receptions, and formal dinners',
              },
              {
                '@type': 'LocationFeatureSpecification',
                name: 'Grand Marble Staircase',
                value: 'Stunning entrance for holiday photo opportunities',
              },
              {
                '@type': 'LocationFeatureSpecification',
                name: 'Entertainment Space',
                value:
                  'DJ, live music, and entertainment coordination available',
              },
              {
                '@type': 'LocationFeatureSpecification',
                name: 'Bar Services',
                value: 'Full bar service with holiday cocktails and beverages',
              },
              {
                '@type': 'LocationFeatureSpecification',
                name: 'Professional AV',
                value: 'Sound system for music, speeches, and presentations',
              },
              {
                '@type': 'LocationFeatureSpecification',
                name: 'Financial District Location',
                value:
                  'Convenient Manhattan location for corporate holiday events',
              },
            ],
            publicAccess: true,
            smokingAllowed: false,
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'Holiday Events & Parties',
            description:
              'Premier Manhattan venue for corporate holiday parties and seasonal celebrations with festive atmosphere and elegant historic setting',
            url: 'https://www.48wallnyc.com/events/holiday-events',
            isPartOf: {
              '@type': 'WebSite',
              name: '48 Wall Street NYC',
              url: 'https://www.48wallnyc.com',
            },
            about: {
              '@type': 'EventVenue',
              name: '48 Wall Street',
            },
            specialty: [
              'Corporate Holiday Parties',
              'Holiday Galas',
              'End-of-Year Celebrations',
              'Seasonal Corporate Events',
              'Holiday Networking Events',
              'Company Christmas Parties',
            ],
          }),
        }}
      />
      {/* Temporarily disabled: only the homepage promo banner should show.
          Re-enable by uncommenting this and its import above.
      <SpeakeasyPromoBanner />
      */}
      {/*
        Bookable holiday experiences. Event + Offer schema is what makes these
        eligible for Google event rich results and gives answer engines the
        concrete price, date and capacity facts they need to cite us.
      */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Bookable Holiday Experiences at 48 Wall Street',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                item: {
                  '@type': 'Event',
                  name: 'The Alexander Hamilton Private Dinner',
                  description:
                    'Exclusive use of The Alexander Hamilton Office for a two hour private dinner seating overlooking Wall Street, with a bespoke menu planned with the culinary team and dedicated service throughout.',
                  eventStatus: 'https://schema.org/EventScheduled',
                  eventAttendanceMode:
                    'https://schema.org/OfflineEventAttendanceMode',
                  startDate: '2026-09-23T16:00:00-04:00',
                  endDate: '2026-12-30T22:00:00-05:00',
                  maximumAttendeeCapacity: 8,
                  image: [
                    'https://www.48wallnyc.com/spaces/hamilton-room/gallery-02.jpg',
                  ],
                  location: {
                    '@type': 'Place',
                    name: 'The Alexander Hamilton Office at 48 Wall Street',
                    address: {
                      '@type': 'PostalAddress',
                      streetAddress: '48 Wall Street, Lobby 1',
                      addressLocality: 'New York',
                      addressRegion: 'NY',
                      postalCode: '10005',
                      addressCountry: 'US',
                    },
                  },
                  organizer: {
                    '@type': 'Organization',
                    name: '48 Wall Street',
                    url: 'https://www.48wallnyc.com',
                  },
                  offers: {
                    '@type': 'Offer',
                    price: '500.00',
                    priceCurrency: 'USD',
                    availability: 'https://schema.org/InStock',
                    validFrom: '2026-09-01T00:00:00-04:00',
                    url: 'https://www.48wallnyc.com/spaces/hamilton-room',
                    eligibleQuantity: {
                      '@type': 'QuantitativeValue',
                      minValue: 4,
                      maxValue: 8,
                      unitText: 'guests',
                    },
                    description:
                      '$500 per person, plus a 24% administrative fee and 8.875% New York sales tax. The room seats 4 to 8 guests and is never shared.',
                  },
                },
              },
              {
                '@type': 'ListItem',
                position: 2,
                item: {
                  '@type': 'Event',
                  name: 'Hidden Holiday Speakeasy at The Vault',
                  description:
                    'A Prohibition inspired private speakeasy in the original 1927 bank vault beneath the Banking Hall, with a custom wooden bar, craft cocktails, barrel highboy tables, a black and white dance floor and live entertainment.',
                  eventStatus: 'https://schema.org/EventScheduled',
                  eventAttendanceMode:
                    'https://schema.org/OfflineEventAttendanceMode',
                  startDate: '2026-11-01T18:00:00-04:00',
                  endDate: '2026-12-31T23:00:00-05:00',
                  maximumAttendeeCapacity: 200,
                  image: [
                    'https://www.48wallnyc.com/gallery/holiday/themes/speakeasy-01.jpg',
                  ],
                  location: {
                    '@type': 'Place',
                    name: 'The Vault at 48 Wall Street',
                    address: {
                      '@type': 'PostalAddress',
                      streetAddress: '48 Wall Street, Lobby 1',
                      addressLocality: 'New York',
                      addressRegion: 'NY',
                      postalCode: '10005',
                      addressCountry: 'US',
                    },
                  },
                  organizer: {
                    '@type': 'Organization',
                    name: '48 Wall Street',
                    url: 'https://www.48wallnyc.com',
                  },
                  offers: {
                    '@type': 'Offer',
                    availability: 'https://schema.org/InStock',
                    priceCurrency: 'USD',
                    priceSpecification: {
                      '@type': 'PriceSpecification',
                      priceCurrency: 'USD',
                      minPrice: 5000,
                    },
                    url: 'https://www.48wallnyc.com/spaces/concourse-level',
                    description:
                      'Private event pricing on request. Contact info@48wallnyc.com.',
                  },
                },
              },
              {
                '@type': 'ListItem',
                position: 3,
                item: {
                  '@type': 'Event',
                  name: 'Winter Wonderland at The Vault',
                  description:
                    'The Vault transformed into an immersive winter installation with luminous snowflakes, illuminated winter trees, ambient candlelight and layered blue lighting, for up to 200 guests.',
                  eventStatus: 'https://schema.org/EventScheduled',
                  eventAttendanceMode:
                    'https://schema.org/OfflineEventAttendanceMode',
                  startDate: '2026-11-01T17:00:00-04:00',
                  endDate: '2026-12-31T23:00:00-05:00',
                  maximumAttendeeCapacity: 200,
                  image: [
                    'https://www.48wallnyc.com/gallery/holiday/themes/winter-wonderland.jpg',
                  ],
                  location: {
                    '@type': 'Place',
                    name: 'The Vault at 48 Wall Street',
                    address: {
                      '@type': 'PostalAddress',
                      streetAddress: '48 Wall Street, Lobby 1',
                      addressLocality: 'New York',
                      addressRegion: 'NY',
                      postalCode: '10005',
                      addressCountry: 'US',
                    },
                  },
                  organizer: {
                    '@type': 'Organization',
                    name: '48 Wall Street',
                    url: 'https://www.48wallnyc.com',
                  },
                  offers: {
                    '@type': 'Offer',
                    availability: 'https://schema.org/InStock',
                    priceCurrency: 'USD',
                    url: 'https://www.48wallnyc.com/spaces/concourse-level',
                    description:
                      'Private event pricing on request. Contact info@48wallnyc.com.',
                  },
                },
              },
            ],
          }),
        }}
      />
      {children}
    </>
  );
}
