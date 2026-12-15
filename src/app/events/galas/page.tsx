import type { Metadata } from 'next';
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd';
import EventDetails from '@/components/EventDetails';
import { galaData } from '@/data';

const url = 'https://www.48wallnyc.com/events/galas';
const description =
  'Gala venue in NYC that seats 350 for dinner or holds 500 standing, in a 1927 Wall Street banking hall with in-house catering, staging and lighting.';
const image = '/gallery/corporate/corporate-31.jpg';

export const metadata: Metadata = {
  title: 'Gala Venue in NYC, Financial District',
  description,
  alternates: { canonical: url },
  openGraph: {
    title: 'Gala Venue in NYC | 48 Wall Street',
    description,
    url,
    siteName: '48 Wall Street NYC',
    images: [
      {
        url: image,
        width: 2400,
        height: 1800,
        alt: 'Gala tables with gold chargers and dark linens under a chandelier',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gala Venue in NYC | 48 Wall Street',
    description,
    images: [image],
  },
};

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Gala Venue',
  name: 'Galas at 48 Wall Street',
  description,
  url,
  provider: { '@id': 'https://www.48wallnyc.com/#eventvenue' },
  areaServed: { '@type': 'City', name: 'New York City' },
};

export default function GalasPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <BreadcrumbJsonLd items={[{ name: 'Galas', path: '/events/galas' }]} />
      <EventDetails {...galaData} />
    </>
  );
}
