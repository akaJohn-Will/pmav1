import { useState } from 'react';
import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { IMAGES, RoutePath } from '../data/usmmaData';

interface VesselsPageProps {
  onNavigate: (to: RoutePath) => void;
}

type VesselFilter = 'all' | 'commercial' | 'msc';

const VESSELS = [
  {
    id: 'container',
    kicker: 'COMMERCIAL · CONTAINER / RO-RO',
    title: 'Container & Roll-On/Roll-Off',
    desc: 'High-tempo transoceanic liner routes where midshipmen stand bridge and engine watches alongside licensed officers.',
    category: 'commercial' as const,
  },
  {
    id: 'tanker',
    kicker: 'COMMERCIAL · TANKER / LNG',
    title: 'Liquid Bulk & LNG Carriers',
    desc: 'Hands-on cargo operations, inert gas systems, and advanced propulsion training aboard Jones Act and international tankers.',
    category: 'commercial' as const,
  },
  {
    id: 'msc',
    kicker: 'FEDERAL · MSC FLEET',
    title: 'Military Sealift Command',
    desc: 'Underway replenishment (UNREP), fleet oilers, and strategic sealift vessels supporting U.S. Navy operations worldwide.',
    category: 'msc' as const,
  },
];

const PREP_ITEMS = [
  'Merchant Mariner Credential (MMC) & TWIC Card',
  'Valid U.S. Passport & Yellow Fever Immunization',
  'STCW Basic Training, Firefighting & Survival Craft',
  'Sea Project Academic Workbooks & Mentor Assignment',
];

export function VesselsPage({ onNavigate }: VesselsPageProps) {
  const [filter, setFilter] = useState<VesselFilter>('all');

  const visibleVessels =
    filter === 'all' ? VESSELS : VESSELS.filter((v) => v.category === filter);

  return (
    <div className="page-enter">
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'Sea Year', to: '/sea-year' },
          { label: 'Vessels & Life at Sea' },
        ]}
        onNavigate={onNavigate}
      />

      <section className="relative bg-light-primary text-light-on-primary overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-lg text-academy-gold uppercase tracking-wider">
              300+ Sea Days · Global Fleet
            </span>
            <h1 className="font-headline text-display-md text-light-on-primary">
              Vessels, Schedule &amp; Life at Sea
            </h1>
            <p className="font-body text-body-lg text-light-on-primary-container text-pretty">
              Assigned by the Office of Shipboard Training, Cadet-Midshipmen sail aboard
              U.S.-flagged commercial vessels and Military Sealift Command (MSC) ships across the
              8-3-7 trimester Sea Year model.
            </p>
          </div>
          <div className="lg:col-span-5">
            <AcademyImage
              src={IMAGES.seaYearVessel}
              alt="Commercial vessel underway during Sea Year"
              className="w-full h-64 object-cover rounded-md border-2 border-academy-gold shadow-lg"
            />
          </div>
        </div>
      </section>

      <section className="py-section-lg max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter vessel types">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-gutter-md py-2 rounded-sm font-label text-label-lg transition-colors cursor-pointer ${
                filter === 'all'
                  ? 'bg-light-primary-container text-light-on-primary'
                  : 'bg-light-surface-container text-light-on-surface hover:bg-light-secondary-container'
              }`}
            >
              All Vessel Types
            </button>
            <button
              type="button"
              onClick={() => setFilter('commercial')}
              className={`px-gutter-md py-2 rounded-sm font-label text-label-lg transition-colors cursor-pointer ${
                filter === 'commercial'
                  ? 'bg-light-primary-container text-light-on-primary'
                  : 'bg-light-surface-container text-light-on-surface hover:bg-light-secondary-container'
              }`}
            >
              Commercial Merchant
            </button>
            <button
              type="button"
              onClick={() => setFilter('msc')}
              className={`px-gutter-md py-2 rounded-sm font-label text-label-lg transition-colors cursor-pointer ${
                filter === 'msc'
                  ? 'bg-light-primary-container text-light-on-primary'
                  : 'bg-light-surface-container text-light-on-surface hover:bg-light-secondary-container'
              }`}
            >
              Military Sealift Command
            </button>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/sea-year')}
            className="text-light-secondary hover:underline font-label text-label-lg cursor-pointer"
          >
            Back to Sea Year Overview
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {visibleVessels.map((v) => (
            <article
              key={v.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm"
            >
              <span className="font-mono text-label-md text-light-secondary">{v.kicker}</span>
              <h2 className="font-headline text-title-lg text-light-primary-container">{v.title}</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">{v.desc}</p>
            </article>
          ))}
        </div>

        {/* 8-3-7 Schedule & Preparation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <div className="lg:col-span-7 bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-lg text-light-primary-container">
                The 8-3-7 Trimester Schedule
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Midshipmen alternate between Kings Point classrooms and commercial vessels in two
                sailing periods (&ldquo;A-Split&rdquo; and &ldquo;B-Split&rdquo;) across Sophomore
                and Junior years, completing Sea Projects graded by Academy faculty.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
              <div className="bg-light-primary-container text-light-on-primary rounded-md p-gutter-md text-center">
                <div className="font-headline text-headline-lg text-academy-gold tabular-nums">
                  4 Months
                </div>
                <div className="font-body text-body-sm text-light-on-primary-container">
                  Sophomore First Sea Term
                </div>
              </div>
              <div className="bg-light-primary-container text-light-on-primary rounded-md p-gutter-md text-center">
                <div className="font-headline text-headline-lg text-academy-gold tabular-nums">
                  8 Months
                </div>
                <div className="font-body text-body-sm text-light-on-primary-container">
                  Junior Second Sea Term
                </div>
              </div>
              <div className="bg-light-primary-container text-light-on-primary rounded-md p-gutter-md text-center">
                <div className="font-headline text-headline-lg text-academy-gold tabular-nums">
                  300+
                </div>
                <div className="font-body text-body-sm text-light-on-primary-container">
                  Verified USCG Sea Days
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
            <h3 className="font-headline text-headline-md text-light-primary-container">
              Preparing for Sea Year
            </h3>
            <ul className="flex flex-col divide-y divide-light-outline-variant">
              {PREP_ITEMS.map((item) => (
                <li
                  key={item}
                  className="py-3 flex items-start gap-3 font-body text-body-md text-light-on-surface"
                >
                  <span
                    className="material-symbols-outlined text-light-secondary shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
