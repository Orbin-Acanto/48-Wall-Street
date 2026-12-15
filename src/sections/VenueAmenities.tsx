'use client';

import CustomButton from '@/components/CustomButton';
import { amenities, homeRooms } from '@/data';
import RoomTable from '@/components/RoomTable';
import Image from 'next/image';
import Link from 'next/link';

export default function VenueAmenities() {
  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-16 text-center">
          <p className="font-secondary text-primary mb-4 text-sm tracking-[0.3em] uppercase">
            Space & Amenities
          </p>
          <h2 className="heading-hero">
            A Lower Manhattan Event Venue Built for Every Occasion
          </h2>
        </div>

        {/* Amenities Grid */}
        <div className="mb-16 grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
          {amenities.map((amenity, index) => (
            <div
              key={index}
              className="group flex flex-col items-center text-center"
            >
              {/* Icon */}
              <div className="mb-4 flex h-20 w-20 items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <Image
                  src={amenity.icon}
                  alt={amenity.title}
                  width={64}
                  height={64}
                  className="h-16 w-16 object-contain"
                />
              </div>

              {/* Title */}
              <h3 className="font-secondary text-primary mb-2 text-sm font-bold tracking-wide uppercase">
                {amenity.title}
              </h3>

              {/* Description */}
              <p className="font-secondary text-dark-black/80 text-xs leading-relaxed capitalize">
                {amenity.description}
              </p>
            </div>
          ))}
        </div>

        {/* Description Text */}
        <div className="mx-auto max-w-5xl space-y-6 text-center">
          <p className="font-secondary text-dark-black/80 text-sm leading-relaxed md:text-base">
            Recent renovations have brought modern technical infrastructure and
            enhanced finishes to 48 Wall Street while preserving the original
            architectural character that makes this venue remarkable. The Grand
            Mezzanine Banking Hall on the main level offers 9,000 square feet
            with 30-foot ceilings, expanded bar service areas, professional
            lighting systems, and full AV infrastructure. Whether you are
            hosting a seated conference for 300 or a cocktail reception for 500,
            the space is configured to support it without compromise.
          </p>

          <p className="font-secondary text-dark-black/80 text-sm leading-relaxed md:text-base">
            <span className="text-dark-black font-bold">48 Wall Street</span>{' '}
            also offers the Concourse Level, an additional 3,000 square feet
            below the main hall that divides into breakout rooms for
            conferences, serves as a pre-function cocktail space, or provides a
            dedicated service and staging area for larger events. The grand
            marble staircase connects both levels and creates natural moments of
            arrival and transition that add to the experience for every guest.
          </p>
        </div>

        <div className="mt-14">
          <RoomTable
            heading="Event Space for 50 to 500 Guests"
            intro="Planning for 200 guests? The Grand Mezzanine has room for a seated dinner of that size, and the Concourse Vault Level holds 200 for a standing reception."
            rows={homeRooms}
          />
        </div>

        <div className="mt-12 flex justify-center">
          <Link href="/about/virtual-tour">
            <CustomButton variant="primary">Virtual Tour</CustomButton>
          </Link>
        </div>
      </div>
    </section>
  );
}
