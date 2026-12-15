import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Bar & Bat Mitzvah Venue NYC',
  description:
    'Celebrate a Bar or Bat Mitzvah at 48 Wall Street, a historic downtown venue in Lower Manhattan with a unique event space for the whole family.',
  keywords:
    'Bar Mitzvah venue NYC, Bat Mitzvah venue Manhattan, Bar Mitzvah venue Financial District, Bat Mitzvah venue New York, Jewish celebration venue NYC, Bar Mitzvah party venue, Bat Mitzvah party space, Manhattan Bar Mitzvah venue, NYC Bat Mitzvah location, historic Bar Mitzvah venue, elegant Bat Mitzvah space, Bar Mitzvah venue with catering, customizable Bar Mitzvah venue, Lower Manhattan Bar Mitzvah, Wall Street Bar Mitzvah venue, mitzvah venue rental NYC, bar mitzvah venues near me, bat mitzvah party venue Manhattan, mitzvah reception space NYC, mitzvah venue 300 guests NYC, downtown mitzvah venue',
  openGraph: {
    title:
      'Bar & Bat Mitzvah Venue NYC | Manhattan Celebration | 48 Wall Street',
    description:
      'Create unforgettable Bar/Bat Mitzvah memories at 48 Wall Street. Historic Manhattan venue with customizable themes, full-service catering, and stunning 1920s architecture. Capacity 50-500 guests.',
    url: 'https://www.48wallnyc.com/events/bar-bat-mitzvahs',
    siteName: '48 Wall Street NYC',
    images: [
      {
        url: '/gallery/bar/bar-01.jpg',
        width: 1200,
        height: 630,
        alt: '48 Wall Street Bar and Bat Mitzvah venue NYC: grand historic setting in the Financial District',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bar & Bat Mitzvah Venue NYC | 48 Wall Street',
    description:
      "Celebrate your Bar/Bat Mitzvah in Manhattan's premier historic venue. Customizable themes, full catering, 50-500 guests.",
    images: ['/gallery/bar/bar-01.jpg'],
  },
  alternates: {
    canonical: 'https://www.48wallnyc.com/events/bar-bat-mitzvahs',
  },
  other: {
    'geo.region': 'US-NY',
    'geo.placename': 'New York City',
    'geo.position': '40.707421;-74.009224',
    ICBM: '40.707421, -74.009224',
  },
};

export default function BarBatMitzvahsLayout({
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
            serviceType: 'Bar & Bat Mitzvah Venue',
            name: 'Bar & Bat Mitzvah Events at 48 Wall Street',
            description:
              'Premier Bar and Bat Mitzvah venue in Manhattan offering customizable event spaces, extensive decor options, full-service catering, entertainment coordination, and professional event planning for celebrations of 50-500 guests. Our historic 1920s venue provides a unique and memorable setting for this important milestone.',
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
              '@type': 'Audience',
              audienceType: 'Families celebrating Bar/Bat Mitzvahs',
            },
            offers: {
              '@type': 'Offer',
              availability: 'https://schema.org/InStock',
              priceRange: '$$$',
              itemOffered: {
                '@type': 'Service',
                name: 'Bar & Bat Mitzvah Event Services',
                description:
                  'Complete Bar/Bat Mitzvah event services including venue, catering, decor, entertainment coordination, and event planning',
              },
            },
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: 'Bar & Bat Mitzvah Services',
              itemListElement: [
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: 'Customizable Themes',
                    description:
                      'Extensive inventory of props and decor for any theme - colorful, modern, classic, or traditional',
                  },
                },
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: 'Full-Service Catering',
                    description:
                      'Kosher and non-kosher catering options with customizable menus',
                  },
                },
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: 'Entertainment Coordination',
                    description:
                      'DJ services, photo booths, dancers, and novelty entertainment',
                  },
                },
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: 'Event Planning',
                    description:
                      'Expert event planners to coordinate every detail of your celebration',
                  },
                },
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: 'Youth-Friendly Space',
                    description:
                      'Plenty of space for 13-year-olds to enjoy with friends and family',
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
                name: 'Bar & Bat Mitzvahs',
                item: 'https://www.48wallnyc.com/events/bar-bat-mitzvahs',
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
            name: '48 Wall Street Bar & Bat Mitzvah Venue',
            description:
              'Elegant historic venue in Manhattan Financial District specializing in Bar and Bat Mitzvah celebrations with customizable themes and full-service event planning',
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
                name: 'Customizable Decor',
                value:
                  'Extensive inventory with thousands of props for personalized themes',
              },
              {
                '@type': 'LocationFeatureSpecification',
                name: 'Youth-Friendly Space',
                value:
                  'Ample space for teenagers to celebrate with friends and family',
              },
              {
                '@type': 'LocationFeatureSpecification',
                name: 'Grand Mezzanine',
                value:
                  '30-foot ceilings and dramatic architecture for memorable photos',
              },
              {
                '@type': 'LocationFeatureSpecification',
                name: 'Entertainment Options',
                value:
                  'DJ services, photo booths, karaoke, and novelty entertainment available',
              },
              {
                '@type': 'LocationFeatureSpecification',
                name: 'Catering Services',
                value: 'Kosher and non-kosher catering options available',
              },
              {
                '@type': 'LocationFeatureSpecification',
                name: 'Expert Event Planning',
                value:
                  'Dedicated event planners with Bar/Bat Mitzvah experience',
              },
              {
                '@type': 'LocationFeatureSpecification',
                name: 'Flexible Layouts',
                value:
                  'Ceremony space, dining area, and dance floor configurations',
              },
              {
                '@type': 'LocationFeatureSpecification',
                name: 'Historic Elegance',
                value:
                  'Original 1920s architecture provides sophisticated backdrop',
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
            name: 'Bar & Bat Mitzvah Events',
            description:
              'Premier Bar and Bat Mitzvah venue in Manhattan with customizable themes, full-service planning, and historic elegance',
            url: 'https://www.48wallnyc.com/events/bar-bat-mitzvahs',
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
              'Bar Mitzvahs',
              'Bat Mitzvahs',
              'Jewish Celebrations',
              'Coming of Age Celebrations',
              'Youth Parties',
            ],
          }),
        }}
      />
      {children}
    </>
  );
}
