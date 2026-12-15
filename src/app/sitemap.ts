import { MetadataRoute } from 'next';
import { shareableBrochures } from '@/data';

// lastModified is the real day the page changed. Update it when you edit a page.
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.48wallnyc.com';

  return [
    // Homepage — highest priority
    {
      url: baseUrl,
      lastModified: '2026-12-14',
      changeFrequency: 'weekly',
      priority: 1.0,
    },

    // Core event pages — primary revenue drivers
    {
      url: `${baseUrl}/events/corporate`,
      lastModified: '2026-12-14',
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/events/conferences`,
      lastModified: '2026-12-14',
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/events/galas`,
      lastModified: '2026-12-14',
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/events/private-parties`,
      lastModified: '2026-12-14',
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/events/holiday-events`,
      lastModified: '2026-12-14',
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/events/non-profit`,
      lastModified: '2026-12-14',
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/events/bar-bat-mitzvahs`,
      lastModified: '2026-12-14',
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/events/weddings`,
      lastModified: '2026-12-14',
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/events/fashion-shows`,
      lastModified: '2026-12-14',
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/events/film-shoots`,
      lastModified: '2026-12-14',
      changeFrequency: 'weekly',
      priority: 0.85,
    },

    // Venue spaces — high value for search
    {
      url: `${baseUrl}/spaces/grand-mezzanine`,
      lastModified: '2026-11-23',
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/spaces/concourse-level`,
      lastModified: '2026-12-14',
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/spaces/banking-hall`,
      lastModified: '2026-11-23',
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/spaces/upper-mezzanine`,
      lastModified: '2026-11-23',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/spaces/5th-floor`,
      lastModified: '2026-11-23',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/spaces/hamilton-room`,
      lastModified: '2026-11-23',
      changeFrequency: 'monthly',
      priority: 0.8,
    },

    // Services
    {
      url: `${baseUrl}/services/production`,
      lastModified: '2026-12-07',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services/catering`,
      lastModified: '2026-12-07',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services/rentals`,
      lastModified: '2026-12-07',
      changeFrequency: 'monthly',
      priority: 0.75,
    },

    // Supporting pages
    {
      url: `${baseUrl}/about`,
      lastModified: '2026-12-07',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/gallery`,
      lastModified: '2026-12-07',
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/location`,
      lastModified: '2026-12-14',
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: '2026-12-07',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: '2026-12-14',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/proposal`,
      lastModified: '2026-11-23',
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/rentals`,
      lastModified: '2026-12-07',
      changeFrequency: 'monthly',
      priority: 0.7,
    },

    {
      url: `${baseUrl}/vendors`,
      lastModified: '2026-11-23',
      changeFrequency: 'monthly',
      priority: 0.7,
    },

    // About sub-pages
    {
      url: `${baseUrl}/about/virtual-tour`,
      lastModified: '2026-12-07',
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/about/floor-plans`,
      lastModified: '2026-12-14',
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/about/digital-brochure`,
      lastModified: '2026-12-07',
      changeFrequency: 'monthly',
      priority: 0.65,
    },
    {
      url: `${baseUrl}/about/event-video`,
      lastModified: '2026-12-07',
      changeFrequency: 'monthly',
      priority: 0.65,
    },
    {
      url: `${baseUrl}/about/customize-plan`,
      lastModified: '2026-12-07',
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/about/rules-regulations`,
      lastModified: '2026-12-07',
      changeFrequency: 'yearly',
      priority: 0.4,
    },

    // Brochures
    {
      url: `${baseUrl}/flipbook`,
      lastModified: '2026-11-23',
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    ...Object.keys(shareableBrochures).map((slug) => ({
      url: `${baseUrl}/b/${slug}`,
      lastModified: '2026-08-20',
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
}
