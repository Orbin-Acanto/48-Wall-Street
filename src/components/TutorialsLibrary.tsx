'use client';

import Link from 'next/link';
import { ArrowUpRight, PlayCircle } from 'lucide-react';
import { StaffHeader } from '@/components/FloorPlanTemplates/StaffHeader';

type Tutorial = {
  title: string;
  blurb: string;
  src: string;
  tool?: { href: string; label: string };
};

// How-to videos recorded against the staff tools. Files live in /public/tutorials.
const TUTORIALS: Tutorial[] = [
  {
    title: 'Document Center',
    blurb:
      'Send clients a packet to sign, from credit card authorizations to the event rules, then track what is still outstanding and pull up signed copies.',
    src: '/tutorials/document-center.mp4',
    tool: { href: '/admin/document-request', label: 'Open Document Center' },
  },
  {
    title: 'Floor Plan Templates',
    blurb:
      'Save a room layout as a reusable template and start a new plan from one, so every event begins from a known-good setup instead of a blank room.',
    src: '/tutorials/floor-plan-templates.mp4',
    tool: { href: '/admin/floor-plans', label: 'Open Floor Plans' },
  },
  {
    title: 'Create Your Floor Plan',
    blurb:
      'Walk through the floor plan editor itself: placing tables, seating, and staging, then exporting the finished plan to share with the client.',
    src: '/tutorials/create-your-floor-plan.mp4',
    tool: { href: '/admin/floor-plans/editor', label: 'Open the editor' },
  },
];

export default function TutorialsLibrary({ staffName }: { staffName: string }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <StaffHeader
        title="Tutorials"
        staffName={staffName}
        active="/admin/tutorials"
      />

      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-8 flex items-center gap-3">
          <PlayCircle className="h-6 w-6 text-[#d2b371]" />
          <p className="max-w-2xl text-gray-600">
            Short how-to videos for the staff tools. Everything is in one place
            here, behind the staff login, so the team can get up to speed
            anytime.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {TUTORIALS.map((tutorial) => (
            <article
              key={tutorial.src}
              className="overflow-hidden border border-gray-200 bg-white shadow-sm"
            >
              <video
                controls
                preload="metadata"
                className="aspect-video w-full bg-black"
              >
                <source src={tutorial.src} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className="p-5">
                <h2 className="text-lg text-gray-900">{tutorial.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {tutorial.blurb}
                </p>
                {tutorial.tool && (
                  <Link
                    href={tutorial.tool.href}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#8a6d2f] hover:text-[#6f561f]"
                  >
                    {tutorial.tool.label}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
