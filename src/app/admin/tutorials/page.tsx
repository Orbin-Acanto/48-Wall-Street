import type { Metadata } from 'next';
import { headers } from 'next/headers';
import TutorialsLibrary from '@/components/TutorialsLibrary';

export const metadata: Metadata = {
  title: 'Tutorials | 48 Wall Street',
  robots: { index: false, follow: false },
};

export default async function TutorialsPage() {
  // Set by middleware from the verified session cookie.
  const name =
    decodeURIComponent((await headers()).get('x-staff-name') ?? '') ||
    'Events Team';
  return <TutorialsLibrary staffName={name} />;
}
