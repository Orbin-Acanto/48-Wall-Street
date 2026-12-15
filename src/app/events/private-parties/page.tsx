import type { Metadata } from 'next';
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd';
import EventDetails from '@/components/EventDetails';
import { privatePartyData } from '@/data';

const url = 'https://www.48wallnyc.com/events/private-parties';
const description =
  'Private event space in NYC for Sweet 16s, quinceañeras, birthdays and engagement parties of 50 to 500 guests, with catering, DJ and decor arranged.';
const image = '/gallery/bar/bar-11.jpg';

export const metadata: Metadata = {
  title: 'Private Event Space NYC for Parties',
  description,
  alternates: { canonical: url },
  openGraph: {
    title: 'Private Event Space NYC | 48 Wall Street',
    description,
    url,
    siteName: '48 Wall Street NYC',
    images: [
      {
        url: image,
        width: 1750,
        height: 1169,
        alt: 'Party tables with white feather centerpieces beside a dance floor',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Private Event Space NYC | 48 Wall Street',
    description,
    images: [image],
  },
};

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Private Event Venue',
  name: 'Private Parties at 48 Wall Street',
  description,
  url,
  provider: { '@id': 'https://www.48wallnyc.com/#eventvenue' },
  areaServed: { '@type': 'City', name: 'New York City' },
};

export default function PrivatePartiesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <BreadcrumbJsonLd
        items={[{ name: 'Private Parties', path: '/events/private-parties' }]}
      />
      <EventDetails {...privatePartyData} />
    </>
  );
}
